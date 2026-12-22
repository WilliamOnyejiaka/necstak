"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { STACK } from "@/lib/data";

const LOG = [
  { p: "$", t: "necstak deploy --env production", c: "text-fg" },
  { p: "›", t: "Building mobile (iOS, Android) ........ done 41s", c: "text-muted" },
  { p: "›", t: "Building web (Next.js, edge) .......... done 18s", c: "text-muted" },
  { p: "›", t: "Running 1,284 API tests ............... passed", c: "text-muted" },
  { p: "›", t: "Migrating database (postgres@16) ...... 3 applied", c: "text-muted" },
  { p: "›", t: "Rolling out to 3 regions .............. healthy", c: "text-muted" },
  { p: "✓", t: "Live in 2m 07s — p95 latency 84ms", c: "text-accent" },
];

/** Terminal that "types" a deploy log on scroll + tech stack grid. */
export default function Stack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-log]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-term]", start: "top 70%" } });
      tl.from("[data-term]", { y: 80, opacity: 0, rotateX: 18, duration: 1.2, ease: "expo.out" });
      lines.forEach((l, i) => {
        const text = l.querySelector<HTMLElement>("[data-txt]")!;
        const full = text.dataset.txt!;
        text.textContent = "";
        const o = { n: 0 };
        tl.set(l, { opacity: 1 }, i ? ">+0.15" : ">-0.4").to(o, {
          n: full.length,
          duration: i === 0 ? 0.9 : 0.45,
          ease: i === 0 ? "none" : "power1.in",
          onUpdate: () => (text.textContent = full.slice(0, Math.round(o.n))),
        });
      });
      gsap.from("[data-chip]", {
        y: 40,
        opacity: 0,
        scale: 0.8,
        stagger: { each: 0.04, from: "random" },
        duration: 0.9,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: "[data-chips]", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-6 py-32 md:px-10 md:py-40">
      <div className="mb-16 grid gap-8 md:grid-cols-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted md:col-span-3">( 04 ) — Our stack</span>
        <h2 className="text-5xl font-medium leading-[0.95] tracking-tighter md:col-span-9 md:text-7xl">
          Modern tools, <span className="serif italic text-accent">battle‑tested</span> in production.
        </h2>
      </div>
      <div className="grid items-start gap-12 md:grid-cols-12" style={{ perspective: "1200px" }}>
        <div data-term className="overflow-hidden rounded-xl border border-line bg-[#0f0f11] shadow-[0_40px_120px_-30px_rgba(212,255,63,0.25)] md:col-span-7">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-muted">necstak — zsh</span>
          </div>
          <div className="min-h-[300px] space-y-2 p-6 font-mono text-[13px] leading-relaxed md:text-sm">
            {LOG.map((l, i) => (
              <div key={i} data-log className={`flex gap-3 opacity-0 ${l.c}`}>
                <span className={i === 0 ? "text-accent" : ""}>{l.p}</span>
                <span data-txt={l.t}>{l.t}</span>
              </div>
            ))}
            <span className="inline-block h-4 w-2 animate-[blink_1s_steps(2)_infinite] bg-accent align-middle" />
          </div>
        </div>
        <ul data-chips className="flex flex-wrap gap-3 md:col-span-5">
          {STACK.map((t) => (
            <li
              key={t}
              data-chip
              className="rounded-full border border-line px-5 py-3 text-lg transition-[background,color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-black"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
