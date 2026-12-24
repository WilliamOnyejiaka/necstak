"use client";
import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

function Spot({ children, className = "", color = "123,92,255" }: { children: ReactNode; className?: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(${color},0.18), transparent 60%)`;
  const border = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(${color},0.9), transparent 60%)`;
  return (
    <motion.div
      ref={ref}
      data-hot
      onPointerMove={(e) => {
        const b = ref.current!.getBoundingClientRect();
        x.set(e.clientX - b.left);
        y.set(e.clientY - b.top);
      }}
      onPointerLeave={() => { x.set(-500); y.set(-500); }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 ${className}`}
    >
      {/* glowing border following the cursor */}
      <motion.div className="pointer-events-none absolute inset-0 rounded-3xl p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: border, WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: bg }} />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}

export default function Bento() {
  return (
    <section className="px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="syne max-w-2xl text-5xl font-bold tracking-tight md:text-7xl">Why teams <span className="grad-text">orbit</span> around us</h2>
          <p className="max-w-sm text-white/60">Senior engineers, honest timelines and infrastructure that doesn’t wake you up at 3am.</p>
        </div>
        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4">
          <Spot className="md:col-span-2 md:row-span-2">
            <div className="flex h-full flex-col justify-between">
              <div className="relative h-48">
                {[0, 1, 2].map((i) => (
                  <motion.div key={i} className="absolute left-1/2 top-1/2 rounded-full border border-white/15"
                    style={{ width: 80 + i * 70, height: 80 + i * 70, marginLeft: -(40 + i * 35), marginTop: -(40 + i * 35) }}
                    animate={{ rotate: 360 }} transition={{ duration: 10 + i * 6, repeat: Infinity, ease: "linear" }}>
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full" style={{ background: ["#36d6ff", "#ff5ec4", "#7dffb2"][i], boxShadow: `0 0 16px ${["#36d6ff", "#ff5ec4", "#7dffb2"][i]}` }} />
                  </motion.div>
                ))}
                <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(#36d6ff,#7b5cff,#ff5ec4,#36d6ff)] shadow-[0_0_60px_#7b5cff]" />
              </div>
              <div>
                <h3 className="syne text-3xl font-bold">Full‑stack, end to end</h3>
                <p className="mt-2 text-white/60">Design, mobile, web, backend, data and DevOps under one roof — no hand‑off chaos.</p>
              </div>
            </div>
          </Spot>
          <Spot color="54,214,255">
            <p className="syne whitespace-nowrap text-5xl font-bold grad-text">8 wks</p>
            <p className="mt-3 text-white/60">Typical idea‑to‑MVP timeline, App Store included.</p>
          </Spot>
          <Spot color="255,94,196">
            <p className="syne whitespace-nowrap text-5xl font-bold grad-text">99.98%</p>
            <p className="mt-3 text-white/60">Average uptime across infrastructure we manage.</p>
          </Spot>
          <Spot color="125,255,178" className="md:col-span-2">
            <div className="flex h-full items-center justify-between gap-6">
              <div>
                <h3 className="syne text-3xl font-bold">Security by default</h3>
                <p className="mt-2 max-w-xs text-white/60">SOC 2‑ready practices, encrypted everything, least‑privilege access, regular pen tests.</p>
              </div>
              <motion.div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/15 text-5xl md:flex" animate={{ rotateY: [0, 180, 360] }} transition={{ duration: 6, repeat: Infinity }}>
                🔒
              </motion.div>
            </div>
          </Spot>
        </div>
      </div>
    </section>
  );
}
