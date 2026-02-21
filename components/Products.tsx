"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const categories = [
  {
    id: "baju",
    label: "Baju",
    tag: "T-Shirt / Kemeja",
    items: ["Oversized Tee", "Graphic Tee", "Kemeja Plain"],
    num: "01",
  },
  {
    id: "hoodie",
    label: "Hoodie",
    tag: "Pullover / Zip",
    items: ["Pullover Hoodie", "Zip Hoodie", "Crewneck"],
    num: "02",
  },
  {
    id: "pin",
    label: "Pin",
    tag: "Enamel / Button",
    items: ["Hard Enamel", "Soft Enamel", "Button Pin"],
    num: "03",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function HoodieIllustration() {
  return (
    <svg width="260" height="260" viewBox="0 0 120 120" fill="none">
      <path d="M30 10 L0 35 L20 40 L20 110 L100 110 L100 40 L120 35 L90 10 L75 20 C70 35 55 38 50 18 C46 28 35 35 30 15 Z" stroke="#111" strokeWidth="2.5" fill="white" />
      <path d="M52 18 C50 30 50 40 50 50" stroke="#111" strokeWidth="2.5" />
      <ellipse cx="60" cy="15" rx="12" ry="8" stroke="#111" strokeWidth="2" fill="white" />
    </svg>
  );
}

function PinIllustration() {
  return (
    <svg width="200" height="200" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="40" stroke="#111" strokeWidth="2.5" fill="white" />
      <circle cx="60" cy="60" r="28" stroke="#111" strokeWidth="2" />
      <circle cx="60" cy="60" r="4" fill="#111" />
    </svg>
  );
}

export default function Products() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCat = categories[activeIndex];

  const goTo = useCallback((index: number, dir?: 1 | -1) => {
    const next = (index + categories.length) % categories.length;
    setDirection(dir ?? (next > activeIndex ? 1 : -1));
    setActiveIndex(next);
  }, [activeIndex]);

  const advance = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % categories.length);
  }, []);

  // Auto-scroll every 3.5 seconds
  const startAuto = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    autoScrollRef.current = setInterval(advance, 3500);
  }, [advance]);

  const stopAuto = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
  }, []);

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, [startAuto, stopAuto]);

  // Touch scroll on nav
  const touchStart = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStart.current - e.changedTouches[0].clientY;
    if (Math.abs(delta) > 30) {
      const dir = delta > 0 ? 1 : -1;
      stopAuto();
      goTo(activeIndex + dir, dir as 1 | -1);
      startAuto();
    }
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, y: dir > 0 ? 40 : -40, scale: 0.95 }),
    center: { opacity: 1, y: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, y: dir > 0 ? -40 : 40, scale: 0.95 }),
  };

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="mb-14"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#999]">Koleksi</span>
        </motion.div>

        {/* Main 3-col layout */}
        <div className="flex gap-0 min-h-[520px]">

          {/* LEFT — product name list */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-44 shrink-0 flex flex-col justify-center divide-y divide-[#e5e5e5] select-none"
          >
            {categories.map((cat, i) => {
              const isActive = activeIndex === i;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    stopAuto();
                    goTo(i, i > activeIndex ? 1 : -1);
                    startAuto();
                  }}
                  className="text-left flex flex-col gap-1 cursor-pointer py-6 pr-8"
                >
                  <motion.span
                    animate={{
                      color: isActive ? "#111" : "#ccc",
                      fontWeight: isActive ? 700 : 400,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-2xl tracking-tight leading-none"
                  >
                    {cat.label}
                  </motion.span>
                  <motion.span
                    animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 4 }}
                    transition={{ duration: 0.3 }}
                    className="text-[9px] tracking-[0.3em] uppercase text-[#999]"
                  >
                    {cat.tag}
                  </motion.span>
                </button>
              );
            })}

            {/* Dot indicators */}
            <div className="flex gap-1.5 pt-6 pb-2">
              {categories.map((_, i) => (
                <motion.span
                  key={i}
                  animate={{ width: activeIndex === i ? 16 : 4, backgroundColor: activeIndex === i ? "#111" : "#ddd" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[3px] rounded-full"
                  style={{ display: "inline-block" }}
                />
              ))}
            </div>
          </motion.nav>

          {/* CENTER — product image */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeCat.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease }}
                className="flex items-center justify-center"
              >
                {activeCat.id === "baju" ? (
                  <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    <Image src="/tee.png" alt="Baju" fill className="object-contain drop-shadow-xl" />
                  </div>
                ) : activeCat.id === "hoodie" ? (
                  <HoodieIllustration />
                ) : (
                  <PinIllustration />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT — product info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="w-56 shrink-0 flex flex-col justify-center pl-8 border-l border-[#e5e5e5]"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeCat.id}
                custom={direction}
                initial={{ opacity: 0, y: direction > 0 ? 20 : -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction > 0 ? -20 : 20 }}
                transition={{ duration: 0.4, ease }}
                className="flex flex-col gap-5"
              >
                <div>
                  <p className="text-[9px] tracking-[0.35em] uppercase text-[#999] mb-2">{activeCat.tag}</p>
                  <h3 className="text-3xl font-bold tracking-tighter text-[#111]">{activeCat.label}</h3>
                </div>
                <ul className="flex flex-col gap-2">
                  {activeCat.items.map((item) => (
                    <li key={item} className="text-[10px] tracking-wider uppercase text-[#999] flex items-center gap-2">
                      <span className="w-3 h-px bg-[#ddd] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#order"
                  className="mt-2 w-full text-center text-[10px] tracking-widest uppercase border border-[#111] text-[#111] py-3 hover:bg-[#111] hover:text-white transition-all duration-300"
                >
                  Pesan Sekarang
                </a>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Mobile fallback */}
        <div className="md:hidden mt-12 divide-y divide-[#e5e5e5]">
          {categories.map((cat) => (
            <div key={cat.id} className="py-6">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="text-[11px] font-mono text-[#bbb]">{cat.num}</span>
                <h3 className="text-3xl font-bold tracking-tighter text-[#111]">{cat.label}</h3>
              </div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#999] mb-3">{cat.tag}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {cat.items.map((item) => (
                  <span key={item} className="text-[9px] tracking-wider uppercase border border-[#e5e5e5] text-[#999] px-3 py-1.5">{item}</span>
                ))}
              </div>
              <a href="#order" className="text-[9px] tracking-widest uppercase border border-[#111] text-[#111] px-5 py-2 inline-block hover:bg-[#111] hover:text-white transition-all duration-300">
                Pesan
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
