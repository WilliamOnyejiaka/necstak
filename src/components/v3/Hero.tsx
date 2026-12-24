"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ProximityText from "./ProximityText";
import { useBooted } from "../v2/useBooted";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const WORDS = ["Apps.", "Sites.", "APIs.", "Data."];
const CHIPS = [
  { t: "iOS & Android", pos: "left-[5%] top-[60%]" },
  { t: "Next.js platforms", pos: "right-[5%] top-[54%]" },
  { t: "PostgreSQL", pos: "left-[9%] bottom-[9%]" },
  { t: "REST & GraphQL", pos: "right-[7%] bottom-[9%]" },
];
const ease = [0.2, 0.8, 0.2, 1] as const;

/** Pinned 3D hero: objects orbit the headline, then drift apart as you scroll. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const booted = useBooted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.4, 0.8], ["blur(0px)", "blur(10px)"]);

  return (
    <section id="top" ref={ref} data-bg="#f5f2ec" data-fg="#141213" className="relative h-[230vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 0.85 }} animate={booted ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.8, ease, delay: 0.2 }}>
          <Scene progress={scrollYProgress} />
        </motion.div>

        <motion.div style={{ scale, opacity, filter: blur }} className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 0.8 }} className="eyebrow mb-8 rounded-full border border-black/10 bg-white/60 px-4 py-2 backdrop-blur">
            Software engineering studio · Est. 2016
          </motion.p>
          <h1 className="pointer-events-auto text-[16vw] font-semibold leading-[0.86] tracking-[-0.045em] md:text-[9.5vw]">
            {WORDS.map((w, i) => (
              <span key={w} className={`block overflow-hidden ${i % 2 ? "md:pl-[10vw]" : "md:pr-[10vw]"}`}>
                <motion.span
                  className={`inline-block ${i === 3 ? "text-[var(--orange)]" : ""}`}
                  initial={{ y: "105%" }}
                  animate={booted ? { y: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.1, duration: 1.1, ease }}
                >
                  <ProximityText text={w} />
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={booted ? { opacity: 1 } : {}} transition={{ delay: 1.3, duration: 1 }} className="mt-10 max-w-lg text-lg leading-relaxed text-black/65">
            We design, build and scale mobile apps, web platforms, APIs and data infrastructure for ambitious companies.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.45, duration: 0.8, ease }} className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="group flex items-center gap-3 rounded-full bg-[var(--ink3)] py-2 pl-6 pr-2 text-sm font-medium text-[var(--cream)]">
              Book a discovery call
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--orange)] transition-transform duration-300 group-hover:rotate-45">↗</span>
            </a>
            <a href="#projects" className="rounded-full border border-black/15 bg-white/50 px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-white">
              View our work
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 z-10 hidden md:block">
          {CHIPS.map((c, i) => (
            <motion.span
              key={c.t}
              className={`dm absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-[12px] text-black/75 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur ${c.pos}`}
              initial={{ opacity: 0, y: 10 }}
              animate={booted ? { opacity: 1, y: [0, -6, 0] } : {}}
              transition={{ opacity: { delay: 1.6 + i * 0.1 }, y: { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" } }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" />
              {c.t}
            </motion.span>
          ))}
        </motion.div>

        <motion.div style={{ opacity }} className="dm absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-black/50">
          <span className="relative block h-8 w-[18px] rounded-full border border-black/25">
            <motion.span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-black/50" animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
          </span>
          Scroll
        </motion.div>
      </div>
    </section>
  );
}
