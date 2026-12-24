"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  { t: "Discover", w: "Week 1", d: "Stakeholder workshops, technical audit and a prioritised roadmap with clear success metrics." },
  { t: "Design", w: "Weeks 2–3", d: "User flows, interactive prototypes and a design system, validated with real users." },
  { t: "Build", w: "Weeks 3–8", d: "Two‑week sprints with weekly demos. Mobile, web, API and data delivered in lock‑step." },
  { t: "Launch & scale", w: "Ongoing", d: "Release, monitor and iterate — with SLAs, performance tuning and a roadmap for what’s next." },
];

/** Horizontal timeline whose progress line fills as you scroll through it. */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" data-bg="#f5f2ec" data-fg="#141213" className="px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 grid gap-8 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">04 — Process</p>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.035em] md:col-span-9 md:text-7xl">
            A clear path from idea <span className="text-[var(--orange)]">to production.</span>
          </h2>
        </div>
        <div ref={ref} className="relative">
          <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-black/10 md:block" />
          <motion.div style={{ scaleX: fill }} className="absolute left-0 right-0 top-[10px] hidden h-[3px] origin-left rounded-full bg-[var(--orange)] md:block" />
          <div className="grid gap-12 md:grid-cols-4 md:gap-8">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className="relative z-10 mb-8 flex h-6 w-6 items-center justify-center rounded-full border border-black/20 bg-[var(--cream)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--ink3)]" />
                </span>
                <p className="dm text-xs uppercase text-black/45">0{i + 1} · {s.w}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-black/60">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
