"use client";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import DotGrid from "./DotGrid";
import Phone from "./Phone";
import { useBooted } from "./useBooted";

const ease = [0.2, 0.8, 0.2, 1] as const;
const LINES = ["We engineer software", "that scales with", "your business."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const booted = useBooted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 120, damping: 20 });
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yDash = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yApi = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const gridO = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => { mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1); }}
      data-theme="light" className="relative overflow-hidden border-b border-[var(--rule)] pt-16"
    >
      <motion.div style={{ opacity: gridO }} className="absolute inset-0"><DotGrid /></motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_40%,var(--paper),transparent_70%)]" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <motion.div style={{ y: textY }} className="md:col-span-7">
          <motion.a
            href="#work"
            initial={{ opacity: 0, y: 10 }}
            animate={booted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--surface)] py-1 pl-1 pr-3 text-sm backdrop-blur transition-colors hover:border-[var(--blue)]"
          >
            <span className="rounded-full bg-[var(--blue-soft)] px-2 py-0.5 text-xs font-medium text-[var(--blue)]">New</span>
            BookiRides app — launching soon
            <span className="text-[var(--muted)]">→</span>
          </motion.a>
          <h1 className="text-[12vw] font-semibold leading-[0.98] tracking-[-0.045em] md:text-[5.6vw]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={booted ? { y: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.09, duration: 1, ease }}
                >
                  {i === 1 ? <>that <span className="text-[var(--blue)]">scales</span> with</> : l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6, duration: 0.8, ease }} className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Necstak is an engineering partner for ambitious companies. We design, build and operate mobile apps, web platforms, APIs and data infrastructure — end to end.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.72, duration: 0.8, ease }} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--blue)]">
              Start a project
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-xl border border-[var(--rule)] bg-[var(--surface)] px-5 py-3.5 text-sm font-medium transition-colors hover:border-black/25">
              See case studies
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={booted ? { opacity: 1 } : {}} transition={{ delay: 0.95, duration: 0.8 }} className="mt-12 flex items-center gap-4 text-sm text-[var(--muted)]">
            <div className="flex -space-x-2">
              {["#2b3dff", "#0b0b0c", "#ff6b3d", "#10b981"].map((c, i) => (
                <span key={i} className="h-8 w-8 rounded-full border-2 border-[var(--paper)]" style={{ background: c }} />
              ))}
            </div>
            <span><b className="font-semibold text-[var(--ink)]">4.9/5</b> from 60+ product teams on Clutch</span>
          </motion.div>
        </motion.div>

        <div className="relative hidden h-[560px] md:col-span-5 md:block" style={{ perspective: 1400 }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative h-full">
            {/* dashboard card */}
            <motion.div style={{ y: yDash }} className="absolute -left-12 top-2 z-10 w-[280px]">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 1, ease }} className="panel theme-light p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--muted)]">Monthly active users</span>
                  <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-600">+24.1%</span>
                </div>
                <p className="mt-1 text-2xl font-semibold tracking-tight">482,910</p>
                <svg viewBox="0 0 260 70" className="mt-3 w-full">
                  <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2b3dff" stopOpacity=".25" /><stop offset="1" stopColor="#2b3dff" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 60 C 30 55, 50 30, 80 38 S 130 58, 160 32 S 220 8, 260 12 L 260 70 L 0 70 Z" fill="url(#hg)" />
                  <motion.path d="M0 60 C 30 55, 50 30, 80 38 S 130 58, 160 32 S 220 8, 260 12" fill="none" stroke="#2b3dff" strokeWidth="2" initial={{ pathLength: 0 }} animate={booted ? { pathLength: 1 } : {}} transition={{ delay: 1, duration: 1.6, ease: "easeInOut" }} />
                </svg>
              </motion.div>
            </motion.div>
            {/* phone */}
            <motion.div style={{ y: yPhone }} className="absolute left-1/2 top-10 w-[250px] -translate-x-[30%]">
              <motion.div initial={{ opacity: 0, y: 80 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 1.2, ease }}>
                <Phone />
              </motion.div>
            </motion.div>
            {/* api card */}
            <motion.div style={{ y: yApi }} className="absolute -left-6 bottom-6 z-10 w-[290px]">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 1, ease }} className="overflow-hidden rounded-[20px] bg-[var(--ink)] p-5 font-mono text-[12px] leading-relaxed text-white/80 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span><span className="text-emerald-400">GET</span> /v1/payments</span>
                  <span className="text-emerald-400">200 · 42ms</span>
                </div>
                <div>{"{"} <span className="text-[#9aa6ff]">&quot;status&quot;</span>: <span className="text-emerald-300">&quot;settled&quot;</span>,</div>
                <div>&nbsp;&nbsp;<span className="text-[#9aa6ff]">&quot;amount&quot;</span>: <span className="text-amber-300">420000</span> {"}"}</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
