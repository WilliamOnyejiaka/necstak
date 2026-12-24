"use client";
import { motion } from "framer-motion";
import Tilt from "./Tilt";
import { IconApi, IconBrowser, IconCloud, IconDb, IconPen, IconPhone } from "./Icons";

const SERVICES = [
  { I: IconPhone, t: "Mobile apps", d: "Native iOS and Android or cross‑platform with React Native and Flutter — engineered for performance and store approval.", tags: ["Swift", "Kotlin", "React Native", "Flutter"], span: "md:col-span-4 md:row-span-2", feature: true },
  { I: IconBrowser, t: "Web development", d: "Marketing sites, SaaS products and portals built on Next.js — fast, accessible and SEO‑ready.", tags: ["Next.js", "React", "TypeScript"], span: "md:col-span-2" },
  { I: IconApi, t: "APIs & integrations", d: "Secure, documented REST and GraphQL APIs, webhooks and third‑party integrations.", tags: ["Node.js", "Go", "GraphQL"], span: "md:col-span-2" },
  { I: IconDb, t: "Database management", d: "Modelling, migrations, performance tuning, replication and backups for data you can trust.", tags: ["PostgreSQL", "MongoDB", "Redis"], span: "md:col-span-2" },
  { I: IconCloud, t: "Cloud & DevOps", d: "Infrastructure as code, CI/CD pipelines, monitoring and on‑call support.", tags: ["AWS", "Kubernetes", "Terraform"], span: "md:col-span-2" },
  { I: IconPen, t: "Product design", d: "Research, UX and UI design systems that make complex products feel simple.", tags: ["Research", "UX/UI", "Prototyping"], span: "md:col-span-2" },
];

const reveal = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" } };

export default function Services() {
  return (
    <section id="services" data-bg="#141213" data-fg="#f5f2ec" className="px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">01 — Services</p>
          <div className="md:col-span-9">
            <motion.h2 {...reveal} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }} className="text-5xl font-semibold leading-[0.95] tracking-[-0.035em] md:text-7xl">
              End‑to‑end engineering, <span className="text-[var(--orange)]">from first sketch to scale.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid auto-rows-[minmax(240px,auto)] gap-4 md:grid-cols-8">
          {SERVICES.map((s, i) => (
            <motion.div key={s.t} {...reveal} transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }} className={s.span}>
              <Tilt className={`group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 p-7 transition-colors duration-500 ${s.feature ? "bg-[var(--orange)] text-[var(--ink3)]" : "bg-white/[0.04] hover:bg-white/[0.07]"}`}>
                <div className="flex items-start justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.feature ? "bg-[var(--ink3)] text-[var(--cream)]" : "bg-white/10"}`}>
                    <s.I className="h-6 w-6" />
                  </span>
                  <span className="dm text-xs opacity-60">0{i + 1}</span>
                </div>
                {s.feature && (
                  <div className="my-8 hidden items-end justify-center gap-4 md:flex">
                    {[0, 1, 2].map((k) => (
                      <motion.div key={k} className="w-24 rounded-[22px] border border-black/15 bg-[var(--cream)] p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
                        style={{ height: [170, 210, 170][k] }} animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, delay: k * 0.4, ease: "easeInOut" }}>
                        <div className="h-full rounded-[16px] bg-white p-2">
                          <div className="h-8 rounded-lg" style={{ background: ["#141213", "#6d5cff", "#ff5b2e"][k] }} />
                          <div className="mt-2 space-y-1.5">{[90, 70, 80, 55].map((w, j) => <div key={j} className="h-1.5 rounded bg-black/10" style={{ width: `${w}%` }} />)}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
                <div>
                  <h3 className={`font-semibold tracking-tight ${s.feature ? "text-5xl md:text-6xl" : "text-2xl"}`}>{s.t}</h3>
                  <p className={`mt-3 leading-relaxed ${s.feature ? "max-w-md text-lg text-black/75" : "text-white/60"}`}>{s.d}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className={`dm rounded-full px-3 py-1 text-[11px] ${s.feature ? "bg-black/10" : "border border-white/10 text-white/70"}`}>{t}</span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
