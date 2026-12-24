"use client";
import { motion } from "framer-motion";

const TIERS = [
  { n: "Launch", p: "From $1,500", d: "Validate an idea fast.", f: ["MVP mobile app or website", "Design + build in 6–8 weeks", "API & database setup", "Store / domain launch"], hot: false },
  { n: "Scale", p: "From $1,200 / mo", d: "A dedicated product squad.", f: ["PM, designer & 3+ engineers", "Mobile, web & backend", "Weekly demos, 2‑week sprints", "CI/CD & monitoring"], hot: true },
  { n: "Run", p: "From $300 / mo", d: "Keep it fast & safe.", f: ["24/7 monitoring & on‑call", "Database tuning & backups", "Security patches", "99.95% uptime SLA"], hot: false },
];

export default function Engage() {
  return (
    <section id="engage" className="px-6 py-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/50">Ways to work</p>
          <h2 className="syne text-5xl font-bold tracking-tight md:text-7xl">Pick your <span className="grad-text">trajectory</span></h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, y: 60, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -10 }}
              className={`relative flex flex-col rounded-3xl p-8 ${t.hot ? "spin-border bg-[#0d0f22] shadow-[0_0_80px_-20px_#7b5cff]" : "glass"}`}
              data-hot
            >
              {t.hot && <span className="absolute -top-3 left-8 rounded-full bg-[linear-gradient(90deg,#36d6ff,#7b5cff,#ff5ec4)] px-3 py-1 text-xs font-semibold">Most popular</span>}
              <h3 className="syne text-3xl font-bold">{t.n}</h3>
              <p className="mt-1 text-white/50">{t.d}</p>
              <p className="syne mt-6 text-4xl font-bold">{t.p}</p>
              <ul className="mt-6 flex-1 space-y-3 text-white/80">
                {t.f.map((f) => (
                  <li key={f} className="flex gap-3"><span className="text-[#7dffb2]">✦</span>{f}</li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 rounded-full py-3 text-center font-medium transition-all ${t.hot ? "bg-white text-[#05060f] hover:shadow-[0_0_30px_#7b5cff]" : "border border-white/15 hover:bg-white/10"}`}>
                Choose {t.n}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
