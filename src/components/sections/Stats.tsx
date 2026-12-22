"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AWARDS } from "@/lib/data";

const STATS = [
  { n: 150, suffix: "+", label: "Apps & platforms shipped" },
  { n: 99, suffix: ".9%", label: "Uptime across client infra" },
  { n: 12, suffix: "M+", label: "API requests per day" },
  { n: 40, suffix: "+", label: "Engineers & designers" },
];

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
        });
      });
      gsap.from("[data-stat]", {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-stats]", start: "top 85%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-award]").forEach((row) => {
        gsap.from(row, {
          clipPath: "inset(0 100% 0 0)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-6 py-32 md:px-10">
      <div data-stats className="grid grid-cols-2 gap-y-16 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} data-stat className="border-l border-line pl-6">
            <div className="text-7xl font-medium tracking-tighter md:text-[7vw]">
              <span data-count={s.n}>0</span>
              <span className="serif italic text-accent">{s.suffix}</span>
            </div>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-40 grid gap-10 md:grid-cols-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted md:col-span-3">( 05 ) — Recognition</span>
        <ul className="md:col-span-9">
          {AWARDS.map((a) => (
            <li
              key={a.org}
              data-award
              data-cursor="Wow"
              className="group grid grid-cols-12 items-center border-t border-line py-6 transition-colors duration-300 hover:text-accent"
            >
              <span className="col-span-5 text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">{a.org}</span>
              <span className="col-span-5 text-muted serif italic text-xl md:text-2xl">{a.title}</span>
              <span className="col-span-2 text-right font-mono text-sm">{a.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
