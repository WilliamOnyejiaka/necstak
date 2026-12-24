"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useBooted } from "../v2/useBooted";

const Galaxy = dynamic(() => import("./Galaxy"), { ssr: false });

const LINE1 = "Engineering the next".split(" ");
const LINE2 = "universe of software".split(" ");

function Word({ w, i, booted, grad }: { w: string; i: number; booted: boolean; grad?: boolean }) {
  return (
    <motion.span
      className={`mr-[0.22em] inline-block ${grad ? "grad-text" : ""}`}
      initial={{ opacity: 0, filter: "blur(16px)", y: 30 }}
      animate={booted ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
      transition={{ duration: 1.1, delay: 0.4 + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {w}
    </motion.span>
  );
}

/** Particle-galaxy hero; scrolling flies the camera into the galaxy core. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const booted = useBooted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const textO = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textS = useTransform(scrollYProgress, [0, 0.55], [1, 0.85]);
  const veil = useTransform(scrollYProgress, [0.7, 1], [0, 1]);

  return (
    <section id="top" ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={booted ? { opacity: 1 } : {}} transition={{ duration: 2 }}>
          <Galaxy progress={scrollYProgress} />
        </motion.div>
        {/* aurora blobs */}
        <div className="pointer-events-none absolute -left-[10%] top-[10%] h-[50vmax] w-[50vmax] rounded-full bg-[#7b5cff] opacity-20 blur-[120px] [animation:v4-aurora_14s_ease-in-out_infinite_alternate]" />
        <div className="pointer-events-none absolute -right-[10%] bottom-0 h-[45vmax] w-[45vmax] rounded-full bg-[#ff5ec4] opacity-15 blur-[120px] [animation:v4-aurora_18s_ease-in-out_infinite_alternate-reverse]" />

        <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_55%_45%_at_50%_52%,rgba(5,6,15,0.7),transparent_75%)]" />
        <motion.div style={{ y: textY, opacity: textO, scale: textS }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={booted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7dffb2] opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-[#7dffb2]" />
            </span>
            Now booking projects for Q1 2027
          </motion.span>
          <h1 className="syne max-w-6xl text-[12vw] font-bold leading-[0.95] tracking-[-0.04em] md:text-[6.6vw]">
            <span className="block">{LINE1.map((w, i) => <Word key={i} w={w} i={i} booted={booted} />)}</span>
            <span className="block">{LINE2.map((w, i) => <Word key={i} w={w} i={i + LINE1.length} booted={booted} grad={i === 0} />)}</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={booted ? { opacity: 1 } : {}}
            transition={{ delay: 1.3, duration: 1 }}
            className="mt-8 max-w-xl text-lg text-white/60"
          >
            Necstak builds mobile apps, websites, APIs and data platforms for teams who want to move at the speed of light.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={booted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <a href="#contact" className="group relative overflow-hidden rounded-full bg-white px-7 py-3.5 font-medium text-[#05060f]">
              <span className="absolute inset-0 translate-y-full bg-[linear-gradient(90deg,#36d6ff,#7b5cff,#ff5ec4)] transition-transform duration-500 group-hover:translate-y-0" />
              <span className="relative transition-colors group-hover:text-white">Start your project</span>
            </a>
            <a href="#work" className="glass rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white/10">See our work →</a>
          </motion.div>
        </motion.div>
        <motion.div style={{ opacity: veil }} className="pointer-events-none absolute inset-0 z-20 bg-[#05060f]" />
        <motion.div style={{ opacity: textO }} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/40">
          Scroll to enter
        </motion.div>
      </div>
    </section>
  );
}
