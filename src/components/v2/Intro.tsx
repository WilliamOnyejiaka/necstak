"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markLoaded } from "@/lib/loaded";

/** Brief, quiet entrance: logo mark draws in, then the sheet slides away. */
export default function Intro() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const a = setTimeout(markLoaded, 900);
    const b = setTimeout(() => { setDone(true); document.documentElement.style.overflow = ""; }, 1000);
    return () => { clearTimeout(a); clearTimeout(b); document.documentElement.style.overflow = ""; };
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="theme-light fixed inset-0 z-[90] flex items-center justify-center bg-[var(--paper)]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
        >
          <motion.div className="flex items-center gap-3 text-2xl font-semibold tracking-tight" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <motion.span className="block h-5 w-5 rounded-[5px] bg-[var(--blue)]" initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} />
            Necstak
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
