"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BrowserVisual, CodeVisual, NodesVisual, PhonesVisual, TableVisual } from "./Visuals";

const CARDS = [
  { n: "01", t: "Mobile apps", d: "Native and cross‑platform apps for iOS and Android — offline‑first, accessible and built to pass store review the first time.", s: ["Swift", "Kotlin", "React Native", "Flutter"], tone: "blue", V: PhonesVisual },
  { n: "02", t: "Web platforms", d: "Marketing sites, SaaS products and customer portals on Next.js. Server‑rendered, fast and SEO‑ready from day one.", s: ["Next.js", "React", "TypeScript", "Tailwind"], tone: "light", V: BrowserVisual },
  { n: "03", t: "APIs & integrations", d: "Versioned REST and GraphQL APIs with authentication, rate limiting, webhooks and documentation partners enjoy.", s: ["Node.js", "Go", "GraphQL", "OpenAPI"], tone: "dark", V: CodeVisual },
  { n: "04", t: "Database management", d: "Data modelling, migrations, query tuning, replication and backups — so your data stays fast, consistent and safe.", s: ["PostgreSQL", "MongoDB", "Redis", "BigQuery"], tone: "light", V: TableVisual },
  { n: "05", t: "Cloud & DevOps", d: "Infrastructure as code, CI/CD, observability and on‑call support across multi‑region cloud environments.", s: ["AWS", "GCP", "Kubernetes", "Terraform"], tone: "blue", V: NodesVisual },
];

const TONE: Record<string, string> = {
  blue: "bg-[var(--blue)] text-white",
  light: "bg-white text-[var(--ink)] border border-[var(--rule)]",
  dark: "bg-[var(--ink)] text-white",
};

function Card({ i, progress, c }: { i: number; progress: MotionValue<number>; c: (typeof CARDS)[number] }) {
  const n = CARDS.length;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [i / n, (i + 1) / n], [0, i === n - 1 ? 0 : 0.18]);
  const V = c.V;
  return (
    <div className="sticky top-0 flex h-screen items-center justify-center px-5 md:px-8">
      <motion.article
        style={{ scale, top: `calc(6vh + ${i * 18}px)` }}
        className={`theme-light relative mx-auto flex h-[76vh] w-full max-w-7xl origin-top flex-col overflow-hidden rounded-[28px] shadow-[0_40px_80px_-50px_rgba(0,0,0,0.5)] ${TONE[c.tone]}`}
      >
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />
        <div className="grid flex-1 gap-10 p-8 md:grid-cols-2 md:p-12">
          <div className="flex flex-col justify-between">
            <span className="mono text-sm opacity-60">{c.n} / 05</span>
            <div>
              <h3 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">{c.t}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed opacity-75">{c.d}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {c.s.map((t) => (
                  <span key={t} className={`mono rounded-md px-2.5 py-1 text-xs ${c.tone === "light" ? "bg-black/[0.05]" : "bg-white/10"}`}>{t}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden md:block"><V /></div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="services" data-theme="dark" className="relative">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-8 pt-28 md:grid-cols-12 md:px-8">
        <p className="label md:col-span-3">Services</p>
        <div className="md:col-span-9">
          <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">
            Five disciplines. <span className="text-[var(--blue)]">One accountable team.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">No hand‑offs between vendors. The same senior team owns design, engineering and operations — so nothing falls through the cracks.</p>
        </div>
      </div>
      <div ref={ref}>
        {CARDS.map((c, i) => <Card key={c.n} i={i} c={c} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
