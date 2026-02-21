"use client";

import { useRef, useEffect, useCallback, useState, ReactNode, Children } from "react";
import { motion, animate } from "framer-motion";

interface Props {
  children: ReactNode;
}

export default function FullPageScroll({ children }: Props) {
  const [currentPage, setCurrentPage] = useState(0);
  const pageRef = useRef(0);
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);
  const totalPages = useRef(0);
  const yRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToPage = useCallback((index: number) => {
    const total = totalPages.current;
    if (total === 0) return;
    const next = Math.max(0, Math.min(total - 1, index));
    if (isScrolling.current) return;

    isScrolling.current = true;
    pageRef.current = next;
    setCurrentPage(next);

    const targetY = -next * window.innerHeight;
    animate(yRef.current, targetY, {
      duration: 0.9,
      ease: [0.77, 0, 0.175, 1],
      onUpdate: (v) => {
        yRef.current = v;
        if (containerRef.current) {
          containerRef.current.style.transform = `translateY(${v}px)`;
        }
      },
      onComplete: () => {
        isScrolling.current = false;
      },
    });
  }, []);

  // Count children on mount
  useEffect(() => {
    if (containerRef.current) {
      totalPages.current = containerRef.current.children.length;
    }
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isScrolling.current) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      scrollToPage(pageRef.current + dir);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isScrolling.current) return;
      const delta = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(delta) < 40) return;
      scrollToPage(pageRef.current + (delta > 0 ? 1 : -1));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToPage(pageRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToPage(pageRef.current - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [scrollToPage]);

  // Anchor link navigation (navbar)
  useEffect(() => {
    const goToHash = () => {
      const hash = window.location.hash;
      if (!hash || !containerRef.current) return;
      const sections = Array.from(containerRef.current.children);
      const idx = sections.findIndex((s) => `#${s.id}` === hash);
      if (idx !== -1) scrollToPage(idx);
    };
    window.addEventListener("hashchange", goToHash);
    return () => window.removeEventListener("hashchange", goToHash);
  }, [scrollToPage]);

  return (
    <div className="h-screen overflow-hidden relative">
      {/* Dot indicators */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5">
        {Array.from({ length: Children.count(children) }).map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToPage(i)}
            aria-label={`Page ${i + 1}`}
            className="w-1.5 rounded-full transition-all duration-300"
            style={{
              height: currentPage === i ? 24 : 6,
              backgroundColor: currentPage === i ? "#111" : "#ccc",
            }}
          />
        ))}
      </nav>

      <div ref={containerRef} style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}
