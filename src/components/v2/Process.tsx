"use client";
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

const STEPS = [
  { t: "Discover", w: "Week 1", d: "Workshops, technical audit and a scoped roadmap. We identify the riskiest assumptions and test them first.", o: ["Product brief", "Architecture review", "Roadmap & estimate"] },
  { t: "Design", w: "Weeks 2–3", d: "User flows, interactive prototypes and a design system — validated with real users before we write production code.", o: ["Prototypes", "Design system", "Usability findings"] },
  { t: "Build", w: "Weeks 3–8", d: "Two‑week sprints with weekly demos and CI from day one. Mobile, web, API and database delivered together.", o: ["Weekly demos", "Automated tests", "Staging environment"] },
  { t: "Launch & operate", w: "Ongoing", d: "Release, monitor and iterate. We stay on with SLAs, performance tuning and a roadmap for what comes next.", o: ["Store & web launch", "Monitoring & on‑call", "Quarterly roadmap"] },
];

export default function Process() {
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 65%", "end 60%"] });

  return (
    <section id="process" data-theme="blue" className="border-b border-[var(--rule)] px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="label mb-6">Process</p>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
              From idea to launch <span className="text-[var(--blue)]">in eight weeks.</span>
            </h2>
            <p className="mt-6 text-[var(--muted)]">A predictable, transparent delivery process — you always know what’s shipping and when.</p>
          </div>
        </div>
        <div ref={line} className="relative md:col-span-7 md:col-start-6">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[var(--rule)]" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-[14px] top-0 w-[3px] origin-top rounded-full bg-[var(--blue)]" />
          {STEPS.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative pb-16 pl-14 last:pb-0"
            >
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-xs font-semibold shadow-sm">{i + 1}</span>
              <p className="mono text-xs text-[var(--muted)]">{s.w}</p>
              <h3 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{s.t}</h3>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-[var(--muted)]">{s.d}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.o.map((o) => <span key={o} className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 text-sm">{o}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
