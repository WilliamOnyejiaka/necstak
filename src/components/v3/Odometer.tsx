"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function Digit({ d, delay }: { d: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref} className="relative inline-block h-[1em] overflow-hidden leading-none">
      <motion.span
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={inView ? { y: `-${d + 10}em` } : {}}
        transition={{ duration: 2 + delay, ease: [0.2, 0.8, 0.2, 1], delay }}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="h-[1em]">{i % 10}</span>
        ))}
      </motion.span>
    </span>
  );
}

const STATS = [
  { v: "150", s: "+", l: "Products shipped" },
  { v: "40", s: "", l: "Engineers & designers" },
  { v: "12", s: "M", l: "API requests per day" },
  { v: "98", s: "%", l: "Client retention" },
];

/** Slot-machine style rolling numbers. */
export default function Odometer() {
  return (
    <section data-bg="#141213" data-fg="#f5f2ec" className="px-4 pb-28 md:px-8">
      <div className="mx-auto grid max-w-7xl border-t border-white/10 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: i * 0.08 }}
            className="border-b border-white/10 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
          >
            <div className="text-7xl font-semibold leading-none tracking-[-0.04em] tabular-nums md:text-[5.5vw]">
              {s.v.split("").map((d, k) => (
                <Digit key={k} d={Number(d)} delay={k * 0.15} />
              ))}
              <span className="text-[var(--orange)]">{s.s}</span>
            </div>
            <p className="dm mt-4 text-xs uppercase text-white/50">{s.l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
