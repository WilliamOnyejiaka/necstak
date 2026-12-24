"use client";
import { motion } from "framer-motion";

const A = [
  ["Necstak shipped our app to both stores in 9 weeks. Flawless.", "Tolu A.", "CEO, Aurora Pay"],
  ["Zero‑downtime database migration of 38TB. Still amazed.", "Ivy M.", "CTO, Saltwater"],
  ["Their API work cut our partner onboarding from weeks to hours.", "Marcus L.", "VP Eng, Orbit"],
  ["Feels like an in‑house team, but faster.", "Priya S.", "Head of Product, Kinfolk"],
];
const B = [
  ["The website loads instantly. Conversions doubled in a month.", "Daniel O.", "Founder, Monolith"],
  ["Best engineering partner we’ve had, by a mile.", "Sara K.", "COO, Nimbus"],
  ["They own problems end‑to‑end. Rare and priceless.", "Femi B.", "CTO, Helix"],
  ["Our realtime API handles 12M calls a day without breaking a sweat.", "Leo W.", "Lead, Quanta"],
];

function Row({ items, reverse }: { items: string[][]; reverse?: boolean }) {
  const cards = items.map(([q, n, r], i) => (
    <figure key={i} className="glass mx-2 w-[340px] shrink-0 rounded-3xl p-6">
      <blockquote className="text-white/80">“{q}”</blockquote>
      <figcaption className="mt-4 flex items-center gap-3 text-sm">
        <span className="h-8 w-8 rounded-full bg-[conic-gradient(#36d6ff,#7b5cff,#ff5ec4,#36d6ff)]" />
        <span><b className="block">{n}</b><span className="text-white/50">{r}</span></span>
      </figcaption>
    </figure>
  ));
  return (
    <div className="fade-x overflow-hidden py-2">
      <motion.div className="flex w-max" animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
        {cards}{cards}
      </motion.div>
    </div>
  );
}

export default function Voices() {
  return (
    <section className="py-32">
      <h2 className="syne mb-14 px-6 text-center text-5xl font-bold tracking-tight md:text-7xl">
        Signals from <span className="grad-text">our clients</span>
      </h2>
      <Row items={A} />
      <Row items={B} reverse />
    </section>
  );
}
