"use client";
import { motion } from "framer-motion";

const NAMES = ["Aurora Pay", "Orbit", "Kinfolk", "Saltwater", "Monolith", "Nimbus", "Helix", "Quanta", "Vela", "Lumen"];

export default function Logos() {
  const row = NAMES.map((n, i) => (
    <span key={i} className="syne flex shrink-0 items-center gap-3 px-10 text-2xl font-bold text-white/40 transition-colors hover:text-white">
      <span className="h-5 w-5 rounded-md border border-current" style={{ borderRadius: i % 3 === 0 ? 999 : i % 3 === 1 ? 6 : 0, transform: i % 3 === 2 ? "rotate(45deg)" : undefined }} />
      {n}
    </span>
  ));
  return (
    <section className="py-16">
      <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-white/40">Trusted by teams shipping at scale</p>
      <div className="fade-x overflow-hidden">
        <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
          {row}{row}
        </motion.div>
      </div>
    </section>
  );
}
