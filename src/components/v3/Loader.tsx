"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markLoaded } from "@/lib/loaded";

/** Wordmark + hairline progress, then the panel lifts away. */
export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const a = setTimeout(markLoaded, 1700);
    const b = setTimeout(() => { setDone(true); document.documentElement.style.overflow = ""; }, 1800);
    return () => { clearTimeout(a); clearTimeout(b); document.documentElement.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#141213] text-[#f5f2ec]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex items-center gap-3 text-4xl font-semibold tracking-tight md:text-5xl"
            >
              <span className="h-3 w-3 rounded-full bg-[#ff5b2e]" />
              necstak
            </motion.p>
          </div>
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/15">
            <motion.div className="h-full origin-left bg-[#ff5b2e]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: [0.6, 0, 0.2, 1] }} />
          </div>
          <p className="dm absolute bottom-8 text-[11px] uppercase tracking-[0.2em] text-white/40">Software engineering studio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
