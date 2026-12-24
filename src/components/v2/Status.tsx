"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { PROJECT_LIST } from "@/lib/projects";

function Count({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

const LIVE = PROJECT_LIST.filter((p) => p.status === "Live").length;
const PLATFORMS = new Set(PROJECT_LIST.map((p) => p.category)).size;

// Real figures only: counted from the project list, plus BookiRides' own public waitlist number.
const STATS = [
  { to: PROJECT_LIST.length, s: "", l: "Products built" },
  { to: LIVE, s: "", l: "Live right now" },
  { to: 3, s: "", l: "Industries · E‑commerce, Mobility, EdTech" },
  { to: 300, s: "+", l: "Riders & drivers on the BookiRides waitlist" },
];

export default function Status() {
  return (
    <section data-theme="lilac" className="border-b border-[var(--rule)] px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
      <div className="mb-12 grid gap-6 md:grid-cols-12">
        <p className="label md:col-span-3">By the numbers</p>
        <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:col-span-9 md:text-7xl">What we’ve <span className="text-[var(--blue)]">delivered so far.</span></h2>
      </div>
      <div className="panel grid grid-cols-2 overflow-hidden md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.8 }}
            className="border-b border-r border-[var(--rule)] p-6 last:border-r-0 md:border-b-0 md:p-8"
          >
            <p className="text-5xl font-semibold tracking-[-0.04em] tabular-nums md:text-6xl">
              <Count to={s.to} suffix={s.s} />
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">{s.l}</p>
          </motion.div>
        ))}
      </div>
      <div className="panel mt-4 p-6 md:p-8">
        <div className="mb-5 flex flex-wrap justify-between gap-2 text-sm">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-[v2-pulse_2s_infinite] rounded-full bg-emerald-500" /> Portfolio status
          </span>
          <span className="text-[var(--muted)]">{LIVE} live · {PROJECT_LIST.length - LIVE} in development · {PLATFORMS} platforms (web & mobile)</span>
        </div>
        <ul>
          {PROJECT_LIST.map((p, i) => {
            const live = p.status === "Live";
            const Row = p.url ? "a" : "div";
            const link = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="border-t border-[var(--rule)] first:border-t-0"
              >
                <Row {...link} className="group flex items-center gap-4 py-3.5">
                  <span className="h-8 w-8 shrink-0 rounded-[8px] border border-[var(--rule)]" style={{ background: p.color }} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{p.title}</span>
                    <span className="mono block truncate text-xs text-[var(--muted)]">{p.url ? p.url.replace("https://", "") : "Play Store & App Store — coming soon"}</span>
                  </span>
                  <span className="hidden text-sm text-[var(--muted)] sm:block">{p.category}</span>
                  <span className={`flex w-36 items-center justify-end gap-2 text-sm ${live ? "" : "text-[var(--muted)]"}`}>
                    <span className={`h-2 w-2 rounded-full ${live ? "bg-emerald-500" : "animate-[v2-pulse_2s_infinite] bg-amber-400"}`} />
                    {p.status}
                    {p.url && <span className="text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--blue)]">↗</span>}
                  </span>
                </Row>
              </motion.li>
            );
          })}
        </ul>
      </div>
      </div>
    </section>
  );
}
