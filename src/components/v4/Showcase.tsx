"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ApiScreen, DataScreen, MobileScreen, WebScreen } from "./Screens";

const FEATURES = [
  { k: "Mobile", t: "Apps that live on the home screen", d: "Native iOS & Android, or one codebase with React Native and Flutter. Offline‑first, 120fps, store‑ready.", S: MobileScreen, c: "#36d6ff" },
  { k: "Web", t: "Websites & platforms at light speed", d: "Next.js sites, SaaS dashboards and portals. Edge‑rendered, accessible, and perfect Lighthouse scores.", S: WebScreen, c: "#7b5cff" },
  { k: "APIs", t: "APIs developers fall in love with", d: "REST and GraphQL with auth, rate‑limiting, webhooks and beautiful docs. Built to be integrated.", S: ApiScreen, c: "#ff5ec4" },
  { k: "Data", t: "Databases that never blink", d: "Modelling, migrations, replication, backups and query tuning across Postgres, Mongo and Redis.", S: DataScreen, c: "#7dffb2" },
];

/** Sticky glass device on the right; its screen changes as feature copy scrolls by on the left. */
export default function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(FEATURES.length - 1, Math.max(0, Math.floor(p * FEATURES.length)))));
  const rotY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const rotX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, 8]);
  const S = FEATURES[active].S;

  return (
    <section id="capabilities" ref={ref} className="relative px-6 py-32 md:px-12">
      <div className="mx-auto mb-24 max-w-3xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/50">Capabilities</p>
        <h2 className="syne text-5xl font-bold tracking-tight md:text-7xl">
          One team. <span className="grad-text">Every layer</span> of the stack.
        </h2>
      </div>
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <div>
          {FEATURES.map((f, i) => (
            <div key={f.k} className="flex min-h-[70vh] items-center">
              <motion.div animate={{ opacity: active === i ? 1 : 0.25, x: active === i ? 0 : -10 }} transition={{ duration: 0.5 }}>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-widest" style={{ borderColor: f.c, color: f.c }}>
                  0{i + 1} · {f.k}
                </span>
                <h3 className="syne text-4xl font-bold leading-tight tracking-tight md:text-5xl">{f.t}</h3>
                <p className="mt-5 max-w-md text-lg text-white/60">{f.d}</p>
                {/* mobile: inline screen */}
                <div className="glass mt-8 aspect-[4/3] overflow-hidden rounded-3xl md:hidden"><f.S /></div>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="hidden md:block">
          <div className="sticky top-[15vh] h-[70vh]" style={{ perspective: 1400 }}>
            <motion.div style={{ rotateY: rotY, rotateX: rotX }} className="relative h-full">
              <div className="absolute -inset-10 rounded-full opacity-40 blur-[80px] transition-colors duration-700" style={{ background: FEATURES[active].c }} />
              <div className="glass relative h-full overflow-hidden rounded-[2.5rem] p-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]">
                <div className="relative h-full overflow-hidden rounded-[2rem] bg-[#0a0b18]">
                  <AnimatePresence mode="wait">
                    <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.97, filter: "blur(10px)" }} transition={{ duration: 0.5 }}>
                      <S />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {FEATURES.map((f, i) => (
                      <motion.span key={f.k} className="h-1.5 rounded-full" animate={{ width: active === i ? 28 : 6, backgroundColor: active === i ? f.c : "rgba(255,255,255,0.25)" }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
