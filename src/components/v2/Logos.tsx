"use client";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { PROJECT_LIST } from "@/lib/projects";

// Repeat the real projects so one row is wider than any screen.
const ROW = [...PROJECT_LIST, ...PROJECT_LIST];

/** Marquee that leans into scroll velocity (Framer useVelocity → skew + nudge). */
export default function Logos() {
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const skew = useTransform(vel, [-2500, 0, 2500], [8, 0, -8], { clamp: true });
  const nudge = useTransform(vel, [-2500, 0, 2500], [60, 0, -60], { clamp: true });

  const row = (copy: number) =>
    ROW.map((p, i) => {
      const inner = (
        <>
          <span className="h-4 w-4 rounded-[5px] border border-[var(--rule)]" style={{ background: p.color }} />
          {p.title}
          <span className="text-xs font-normal text-[var(--muted)]">{p.category === "Mobile" ? "App" : "Website"}</span>
        </>
      );
      const cls = "flex shrink-0 items-center gap-2.5 px-10 text-xl font-semibold tracking-tight text-[var(--ink)] opacity-45 transition-opacity hover:opacity-100";
      const key = `${copy}-${i}`;
      return p.url ? (
        <a key={key} href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 0 && i < PROJECT_LIST.length ? 0 : -1} className={cls}>{inner}</a>
      ) : (
        <span key={key} className={cls}>{inner}</span>
      );
    });
  return (
    <section data-theme="light" className="border-b border-[var(--rule)] py-10">
      <p className="mb-6 text-center text-sm text-[var(--muted)]">Products we’ve built across e‑commerce, mobility and education</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <motion.div style={{ skewX: skew, x: nudge }}>
          <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 35, ease: "linear", repeat: Infinity }}>
            {row(0)}{row(1)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
