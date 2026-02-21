"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const values = [
  { label: "Quality First", desc: "Material premium, tahan lama." },
  { label: "Timeless Design", desc: "Minimal, tidak lekang waktu." },
  { label: "Made Local", desc: "100% produksi Indonesia." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 px-6 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[10px] tracking-[0.4em] uppercase text-[#999] block mb-4"
            >
              Tentang Kami
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tighter text-[#111] leading-tight mb-8"
            >
              Lebih dari
              <br />
              <span className="font-light text-[#bbb]">sekadar pakaian.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-[#666] leading-loose font-light"
            >
              Desain minimal, kualitas tidak pernah dikompromikan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 flex gap-10"
            >
              {[
                { num: "500+", label: "Customers" },
                { num: "100%", label: "Local Made" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="text-3xl font-bold text-[#111] block">{stat.num}</span>
                  <span className="text-[10px] tracking-wider uppercase text-[#999]">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Values */}
          <div className="flex flex-col gap-0">
            {values.map((val, i) => (
              <motion.div
                key={val.label}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-7 border-b border-[#f0f0f0] flex items-start gap-6 cursor-default"
              >
                <span className="text-[10px] font-mono tracking-widest text-[#ddd] mt-1 shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <h4 className="text-base font-semibold tracking-tight text-[#111] mb-2 group-hover:text-[#666] transition-colors duration-300">
                    {val.label}
                  </h4>
                  <p className="text-sm text-[#999] leading-relaxed font-light">
                    {val.desc}
                  </p>
                </div>
                <div className="ml-auto w-6 h-6 shrink-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-4 h-4 text-[#ccc]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            ))}

            {/* Visual block - decorative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 aspect-3/1 bg-[#f8f8f8] flex items-center justify-center overflow-hidden relative"
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "repeating-linear-gradient(45deg, #111 0, #111 1px, transparent 0, transparent 50%)",
                  backgroundSize: "8px 8px",
                }}
              />
              <span className="relative text-[10px] tracking-[0.5em] uppercase text-[#bbb]">
                Shiny Collarbone · Est. 2024
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
