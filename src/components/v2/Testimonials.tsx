"use client";
import { motion } from "framer-motion";

const QUOTES = [
  { q: "Necstak shipped our iOS and Android apps in nine weeks and stayed on as our engineering team. Our rating went from 3.1 to 4.8.", n: "Tolu Adeyemi", r: "CEO, Aurora Bank", big: true },
  { q: "A 38TB migration with zero downtime. Exceptionally senior, exceptionally calm.", n: "Ivy Mensah", r: "CTO, Saltwater Health" },
  { q: "Their API work cut partner onboarding from weeks to hours.", n: "Marcus Lee", r: "VP Engineering, Orbit" },
  { q: "Clear communication, honest estimates and excellent engineering. Rare combination.", n: "Priya Shah", r: "Head of Product, Kinfolk" },
];

export default function Testimonials() {
  return (
    <section data-theme="dark" className="border-b border-[var(--rule)] px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 md:grid-cols-12">
          <p className="label md:col-span-3">Clients</p>
          <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:col-span-9 md:text-7xl">What our partners say.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {QUOTES.map((t, i) => (
            <motion.figure
              key={t.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className={`flex flex-col justify-between rounded-[20px] p-7 ${t.big ? "bg-[var(--blue)] text-white md:row-span-2 md:p-10" : "panel"}`}
            >
              <blockquote className={t.big ? "text-2xl font-medium leading-snug tracking-tight" : "text-lg leading-relaxed"}>“{t.q}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${t.big ? "bg-white text-[var(--blue)]" : "bg-[var(--blue-soft)] text-[var(--blue)]"}`}>
                  {t.n.split(" ").map((x) => x[0]).join("")}
                </span>
                <span>
                  <b className="block text-sm font-semibold">{t.n}</b>
                  <span className={`text-sm ${t.big ? "text-white/70" : "text-[var(--muted)]"}`}>{t.r}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
