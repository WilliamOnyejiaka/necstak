"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROJECTS, SERVICES } from "@/lib/data";
import Art from "../Art";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 150, damping: 18, mass: 0.6 });

  useGSAP(
    () => {
      gsap.from("[data-row]", {
        yPercent: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-rows]", start: "top 80%" },
      });
      gsap.from("[data-rowline]", {
        scaleX: 0,
        duration: 1.4,
        stagger: 0.08,
        ease: "expo.inOut",
        scrollTrigger: { trigger: "[data-rows]", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="services"
      ref={root}
      className="relative px-6 py-32 md:px-10 md:py-40"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="mb-16 grid gap-8 md:grid-cols-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted md:col-span-3">( 03 ) — What we build</span>
        <h2 className="text-5xl font-medium leading-[0.95] tracking-tighter md:col-span-9 md:text-7xl">
          From first commit to <span className="serif italic text-accent">millions</span> of users.
        </h2>
      </div>

      <ul data-rows onPointerLeave={() => setActive(null)}>
        {SERVICES.map((s, i) => (
          <li key={s.name} className="relative" onPointerEnter={() => setActive(i)}>
            <div data-rowline className="h-px origin-left bg-line" />
            <button
              data-row
              onClick={() => setOpen(open === i ? null : i)}
              className="group relative flex w-full items-center justify-between gap-6 overflow-hidden py-8 text-left md:py-10"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
              <span className="relative z-10 flex items-baseline gap-6 transition-[color,transform] duration-500 group-hover:translate-x-4 group-hover:text-bg">
                <span className="font-mono text-sm">0{i + 1}</span>
                <span className="text-4xl font-medium tracking-tighter md:text-7xl">{s.name}</span>
              </span>
              <span
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-2xl transition-all duration-500 group-hover:-translate-x-4 group-hover:border-bg group-hover:text-bg ${open === i ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-6 pb-10 md:grid-cols-12">
                    <p className="text-lg text-muted md:col-span-5 md:col-start-2 md:text-xl">{s.desc}</p>
                    <ul className="flex flex-wrap gap-2 md:col-span-5 md:col-start-8">
                      {s.items.map((it, k) => (
                        <motion.li
                          key={it}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 + k * 0.06, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                          className="rounded-full border border-line px-4 py-2 text-sm"
                        >
                          {it}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
        <div className="h-px bg-line" />
      </ul>

      {/* floating cursor-follow preview */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[260px] w-[200px] overflow-hidden rounded-md md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        initial={{ scale: 0 }}
        animate={{ scale: active === null ? 0 : 1, rotate: active === null ? -12 : 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <motion.div
          className="h-full w-full"
          animate={{ y: `${-(active ?? 0) * 100}%` }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
        >
          {SERVICES.map((_, i) => (
            <div key={i} className="h-full w-full">
              <Art palette={PROJECTS[i % PROJECTS.length].palette} shape={PROJECTS[i % PROJECTS.length].shape} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
