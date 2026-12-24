"use client";
import { motion } from "framer-motion";

const NAMES = ["Aurora Bank", "Orbit", "Saltwater", "Kinfolk", "Monolith", "Nimbus", "Quanta", "Helix"];

/** Quiet trust strip: rating + client wordmarks drifting by. */
export default function Clients() {
  const row = NAMES.map((n) => (
    <span key={n} className="shrink-0 px-10 text-2xl font-semibold tracking-tight text-black/35 transition-colors hover:text-black">{n}</span>
  ));
  return (
    <section data-bg="#f5f2ec" data-fg="#141213" className="rule border-y py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 md:flex-row md:px-8">
        <div className="shrink-0 md:w-64">
          <p className="text-sm text-black/60">Trusted by 60+ product teams</p>
          <p className="mt-1 flex items-center gap-2 text-sm font-medium">
            <span className="text-[var(--orange)]">★★★★★</span> 4.9 on Clutch
          </p>
        </div>
        <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
            {row}{row}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
