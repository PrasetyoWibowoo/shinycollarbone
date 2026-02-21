"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const items = [
  "BAJU",
  "·",
  "HOODIE",
  "·",
  "PIN",
  "·",
  "SHINY COLLARBONE",
  "·",
  "MINIMALIST",
  "·",
  "BAJU",
  "·",
  "HOODIE",
  "·",
  "PIN",
  "·",
  "SHINY COLLARBONE",
  "·",
  "MINIMALIST",
  "·",
];

export default function Marquee() {
  return (
    <div className="py-5 bg-[#111] overflow-hidden flex">
      <motion.div
        className="flex gap-8 items-center whitespace-nowrap pr-8"
        animate={{ x: [0, "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`text-[10px] tracking-[0.35em] uppercase ${
              item === "·" ? "text-white/20" : "text-white/60"
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
