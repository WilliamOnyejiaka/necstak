"use client";
import { motion } from "framer-motion";

const BARS = [38, 62, 45, 80, 56, 92, 70];

/** Pure-CSS phone with a little fintech app UI inside. */
export default function Phone({ animate = true }: { animate?: boolean }) {
  return (
    <div className="theme-light relative aspect-[9/19] w-full rounded-[2.6rem] border-[10px] border-[var(--ink)] bg-[var(--ink)] shadow-[0_50px_80px_-30px_rgba(11,11,12,0.45)]">
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[var(--ink)]" />
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white p-4 pt-10 text-[var(--ink)]">
        <div className="mono flex justify-between text-[9px] opacity-60">
          <span>9:41</span>
          <span>●●● 5G</span>
        </div>
        <p className="mt-4 text-[10px] uppercase opacity-60">Total balance</p>
        <p className="text-2xl font-bold tracking-tight">$48,210.50</p>
        <div className="mt-3 rounded-2xl bg-[var(--blue)] p-3 text-white">
          <div className="flex justify-between text-[9px] opacity-80">
            <span>Weekly</span>
            <span>+12.4%</span>
          </div>
          <div className="mt-2 flex h-16 items-end gap-1.5">
            {BARS.map((b, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-sm bg-white"
                initial={{ height: "8%" }}
                animate={animate ? { height: [`${b}%`, `${Math.max(15, 100 - b)}%`, `${b}%`] } : undefined}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {[
            ["Stripe payout", "+$2,400"],
            ["AWS invoice", "−$318"],
            ["Client: Orbit", "+$9,800"],
          ].map(([a, b], i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 + i * 0.15 }}
              className="flex items-center justify-between rounded-xl bg-[#f2f0eb] px-3 py-2 text-[10px]"
            >
              <span className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-md bg-[var(--ink)]" />
                {a}
              </span>
              <span className="font-bold">{b}</span>
            </motion.div>
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-3 flex justify-around rounded-2xl bg-[var(--ink)] py-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i === 0 ? "bg-[var(--blue)]" : "bg-white/40"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
