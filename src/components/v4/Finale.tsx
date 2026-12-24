"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], ["50%", "3rem"]);
  return (
    <section id="contact" ref={ref} className="px-4 py-24 md:px-8">
      <motion.div style={{ scale, borderRadius: radius }} className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-[#0b0c1c]" />
        <div className="absolute -left-1/4 -top-1/4 h-[70%] w-[70%] rounded-full bg-[#7b5cff] opacity-40 blur-[100px] [animation:v4-aurora_10s_ease-in-out_infinite_alternate]" />
        <div className="absolute -bottom-1/4 -right-1/4 h-[70%] w-[70%] rounded-full bg-[#ff5ec4] opacity-30 blur-[100px] [animation:v4-aurora_12s_ease-in-out_infinite_alternate-reverse]" />
        <div className="absolute left-1/3 top-1/3 h-[40%] w-[40%] rounded-full bg-[#36d6ff] opacity-25 blur-[100px] [animation:v4-aurora_8s_ease-in-out_infinite_alternate]" />
        <div className="relative">
          <h2 className="syne text-[13vw] font-bold leading-[0.9] tracking-[-0.04em] md:text-[8vw]">
            Ready for <br /><span className="grad-text">lift‑off?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/70">Tell us about your app, site, API or data problem. A senior engineer replies within 24 hours.</p>
          <motion.a
            href="mailto:ibekweprecious64561@gmail.com"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="spin-border mt-10 inline-flex max-w-full items-center gap-3 break-all rounded-full bg-[#05060f] px-6 py-4 text-base font-medium md:px-10 md:py-5 md:text-lg shadow-[0_0_60px_-10px_#7b5cff]"
          >
            ibekweprecious64561@gmail.com <span className="grad-text text-2xl">→</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 pb-10 pt-16 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-3">
          <p className="syne flex items-center gap-2 text-2xl font-bold">
            <span className="h-5 w-5 rounded-full bg-[conic-gradient(#36d6ff,#7b5cff,#ff5ec4,#36d6ff)]" /> Necstak
          </p>
          <p className="mt-3 max-w-sm text-white/50">Mobile apps, websites, APIs and data platforms — engineered for the next universe of software.</p>
        </div>
        <ul className="space-y-2 text-white/70">
          {["GitHub", "LinkedIn", "X / Twitter", "Careers"].map((l) => <li key={l}><a href="#top" className="hover:text-white">{l}</a></li>)}
        </ul>
      </div>
      <p className="mx-auto mt-14 flex max-w-7xl justify-between text-xs text-white/40">
        <span>© 2026 Necstak Technologies</span><span>Lagos · London · Remote</span>
      </p>
    </footer>
  );
}
