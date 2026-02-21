"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  { num: "01", title: "Pilih Produk", desc: "Tentukan model & ukuran." },
  { num: "02", title: "Hubungi Kami", desc: "WA atau DM Instagram kami." },
  { num: "03", title: "Bayar", desc: "Konfirmasi & lakukan pembayaran." },
  { num: "04", title: "Dikirim", desc: "Pesanan dikirim ke alamatmu." },
];

export default function HowToOrder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 px-6 bg-[#f8f8f8]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#999] block mb-3">
            Cara Pemesanan
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-[#111] leading-tight">
            Cara Order
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative p-8 border-b md:border-b-0 md:border-r border-[#e5e5e5] last:border-0 group"
            >
              {/* Number */}
              <span className="text-[10px] font-mono tracking-widest text-[#ccc] block mb-6">
                {step.num}
              </span>
              {/* Icon line */}
              <div className="w-8 h-px bg-[#111] mb-6 group-hover:w-full transition-all duration-700" />
              <h3 className="text-lg font-semibold tracking-tight text-[#111] mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-[#777] leading-relaxed font-light">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/6281234567890?text=Halo%2C%20saya%20mau%20order%20produk%20dari%20Shiny%20Collarbone"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-4 bg-[#111] text-white px-10 py-5 min-w-70 hover:bg-[#25D366] transition-all duration-500"
          >
            <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
              <svg
                className="w-5 h-5 fill-white"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-0.5">
                Order via
              </p>
              <p className="text-sm font-semibold tracking-wide">WhatsApp</p>
            </div>
            <svg
              className="w-4 h-4 ml-auto opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M3.293 8.707a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L6.414 7H12a1 1 0 110 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414l-4-4z" transform="rotate(180 8 8)" />
            </svg>
          </motion.a>

          {/* Instagram */}
          <motion.a
            href="https://instagram.com/shinycollarbone"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-4 border-2 border-[#111] text-[#111] px-10 py-5 min-w-70 hover:bg-[#111] hover:text-white transition-all duration-500"
          >
            <div className="shrink-0 w-10 h-10 rounded-full border border-[#e5e5e5] flex items-center justify-center group-hover:border-white/30 transition-colors duration-300">
              <svg
                className="w-5 h-5 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-0.5 group-hover:opacity-60">
                Order via
              </p>
              <p className="text-sm font-semibold tracking-wide">Instagram</p>
            </div>
            <svg
              className="w-4 h-4 ml-auto opacity-30 group-hover:opacity-80 group-hover:translate-x-1 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-xs text-[#ccc] mt-8 tracking-widest uppercase"
        >
          Respon dalam 1×24 jam
        </motion.p>
      </div>
    </section>
  );
}
