"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { markLoaded } from "@/lib/loaded";

/** Gradient ring fills to 100%, then the camera dives through it. */
export default function Loader() {
  const [done, setDone] = useState(false);
  const [dive, setDive] = useState(false);
  const v = useMotionValue(0);
  const pct = useTransform(v, (x) => `${Math.round(x)}%`);
  const dash = useTransform(v, [0, 100], [565, 0]);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const c = animate(v, 100, {
      duration: 2.2,
      ease: [0.6, 0, 0.2, 1],
      onComplete: () => {
        setDive(true);
        setTimeout(markLoaded, 250);
        setTimeout(() => { setDone(true); document.documentElement.style.overflow = ""; }, 1100);
      },
    });
    return () => { c.stop(); document.documentElement.style.overflow = ""; };
  }, [v]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#05060f]"
          animate={{ opacity: dive ? 0 : 1 }}
          transition={{ duration: 0.7, delay: dive ? 0.3 : 0 }}
          exit={{ opacity: 0 }}
        >
          <motion.div animate={{ scale: dive ? 14 : 1 }} transition={{ duration: 1, ease: [0.7, 0, 0.3, 1] }} className="relative">
            <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
              <defs>
                <linearGradient id="v4g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#36d6ff" />
                  <stop offset="50%" stopColor="#7b5cff" />
                  <stop offset="100%" stopColor="#ff5ec4" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
              <motion.circle cx="100" cy="100" r="90" fill="none" stroke="url(#v4g)" strokeWidth="3" strokeLinecap="round" strokeDasharray="565" style={{ strokeDashoffset: dash }} />
            </svg>
            <motion.span className="syne absolute inset-0 flex items-center justify-center text-3xl font-bold tabular-nums text-white">{pct}</motion.span>
          </motion.div>
          <p className="absolute bottom-10 text-xs uppercase tracking-[0.4em] text-white/40">Necstak · initialising</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
