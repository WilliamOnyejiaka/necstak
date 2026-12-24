"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NOTES = [
  { q: "Necstak shipped our iOS and Android apps in nine weeks. Our store rating went from 3.1 to 4.8, and they’re still our engineering partner two years later.", a: "Tolu Adeyemi", r: "CEO, Aurora Bank" },
  { q: "They rebuilt our API and migrated 38TB of data without a minute of downtime. Exceptionally senior team.", a: "Marcus Lee", r: "CTO, Orbit Logistics" },
  { q: "The most professional agency we’ve worked with — clear communication, honest estimates and genuinely excellent engineering.", a: "Priya Shah", r: "Head of Product, Kinfolk" },
  { q: "Our new platform loads in under a second. Qualified leads more than doubled within the first month.", a: "Daniel Okafor", r: "Founder, Monolith" },
];

/** Large editorial quote with crossfade + progress controls. */
export default function Love() {
  const [i, setI] = useState(0);
  const n = NOTES[i];
  const go = (d: number) => setI((v) => (v + d + NOTES.length) % NOTES.length);

  return (
    <section id="love" data-bg="#141213" data-fg="#f5f2ec" className="px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center justify-between">
          <p className="eyebrow">05 — Client voices</p>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-black">←</button>
            <button onClick={() => go(1)} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-black">→</button>
          </div>
        </div>
        <div className="min-h-[340px] md:min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
              <blockquote className="max-w-5xl text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-5xl">
                <span className="text-[var(--orange)]">“</span>{n.q}<span className="text-[var(--orange)]">”</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--orange)] font-semibold text-[var(--ink3)]">
                  {n.a.split(" ").map((x) => x[0]).join("")}
                </span>
                <span>
                  <b className="block font-semibold">{n.a}</b>
                  <span className="dm text-xs uppercase text-white/50">{n.r}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-12 grid grid-cols-4 gap-2">
          {NOTES.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className="h-1 overflow-hidden rounded-full bg-white/15">
              <motion.span className="block h-full bg-[var(--orange)]" initial={false} animate={{ width: k <= i ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
