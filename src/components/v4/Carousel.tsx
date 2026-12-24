"use client";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

const PROJECTS = [
  { n: "Aurora Pay", t: "Fintech · iOS & Android", g: "linear-gradient(135deg,#36d6ff,#7b5cff)" },
  { n: "Orbit", t: "Logistics SaaS · Web", g: "linear-gradient(135deg,#7b5cff,#ff5ec4)" },
  { n: "Saltwater", t: "Health data · Platform", g: "linear-gradient(135deg,#7dffb2,#36d6ff)" },
  { n: "Kinfolk", t: "Audio streaming · Mobile", g: "linear-gradient(135deg,#ff5ec4,#ffb36b)" },
  { n: "Monolith", t: "PropTech · Web app", g: "linear-gradient(135deg,#ffb36b,#ff5ec4)" },
  { n: "Nimbus", t: "Cloud migration · DevOps", g: "linear-gradient(135deg,#36d6ff,#7dffb2)" },
  { n: "Helix", t: "Biotech · Data pipeline", g: "linear-gradient(135deg,#7b5cff,#36d6ff)" },
  { n: "Quanta", t: "Trading · Realtime API", g: "linear-gradient(135deg,#ff5ec4,#7b5cff)" },
];
const N = PROJECTS.length;
const R = "clamp(360px, 42vw, 560px)";

/** Sticky 3D cylinder of project cards — scroll spins it, dragging adds extra spin. */
export default function Carousel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const drag = useMotionValue(0);
  const dragS = useSpring(drag, { stiffness: 60, damping: 20 });
  const scrollRot = useTransform(scrollYProgress, [0, 1], [0, -360 + 360 / N]);
  const rot = useTransform(() => scrollRot.get() + dragS.get());
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);

  return (
    <section id="work" ref={ref} className="relative h-[350vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-[12vh] text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/50">Selected work</p>
          <h2 className="syne text-5xl font-bold tracking-tight md:text-7xl">Our <span className="grad-text">galaxy</span> of launches</h2>
          <p className="mt-3 text-sm text-white/40">Scroll to spin · drag to fling</p>
        </div>
        <div className="mt-40 h-[44vh] w-full" style={{ perspective: 1600 }}>
          <div className="h-full" style={{ transformStyle: "preserve-3d", transform: `translateZ(calc(-1 * ${R}))` }}>
          <motion.div
            className="relative mx-auto h-full w-[min(300px,60vw)] cursor-grab active:cursor-grabbing"
            style={{ transformStyle: "preserve-3d", rotateY: rot, rotateX: tilt }}
            onPan={(_, info) => drag.set(drag.get() + info.delta.x * 0.25)}
            data-hot
          >
            {PROJECTS.map((p, i) => (
              <div
                key={p.n}
                className="absolute inset-0 overflow-hidden rounded-3xl border border-white/15 p-6"
                style={{
                  transform: `rotateY(${(360 / N) * i}deg) translateZ(${R})`,
                  background: `${p.g}`,
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
                <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full border-[18px] border-white/20" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="text-xs font-medium uppercase tracking-widest text-white/80">0{i + 1}</span>
                  <div>
                    <h3 className="syne text-4xl font-bold text-white">{p.n}</h3>
                    <p className="mt-1 text-sm text-white/80">{p.t}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
