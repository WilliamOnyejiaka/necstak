"use client";
import { motion } from "framer-motion";

const GROUPS = [
  { h: "Mobile", items: ["Swift", "Kotlin", "React Native", "Flutter", "Expo"] },
  { h: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind", "Sanity"] },
  { h: "Backend & APIs", items: ["Node.js", "Go", "Python", "GraphQL", "gRPC"] },
  { h: "Data & Cloud", items: ["PostgreSQL", "MongoDB", "Redis", "AWS", "Kubernetes"] },
];

/** Technology matrix — columns by discipline, rows reveal in sequence. */
export default function Stack() {
  return (
    <section id="stack" data-bg="#ebe6dc" data-fg="#141213" className="px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">03 — Technology</p>
          <div className="md:col-span-9">
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.035em] md:text-7xl">A modern, proven stack.</h2>
            <p className="mt-6 max-w-xl text-lg text-black/60">We choose boring technology where it matters and modern tooling where it pays off — always with your team’s long‑term ownership in mind.</p>
          </div>
        </div>
        <div className="rule grid border-t md:grid-cols-4">
          {GROUPS.map((g, gi) => (
            <div key={g.h} className="rule border-b py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="dm mb-6 text-xs uppercase text-black/45">{g.h}</p>
              <ul className="space-y-1">
                {g.items.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + i * 0.05, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                    className="group flex cursor-default items-center justify-between py-1.5 text-2xl font-semibold tracking-tight"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--orange)]">{t}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)] opacity-0 transition-opacity group-hover:opacity-100" />
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
