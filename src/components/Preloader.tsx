"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markLoaded } from "@/lib/loaded";

const WORDS = ["Mobile", "Web", "APIs", "Data", "Necstak"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      document.documentElement.style.overflow = "hidden";
      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLSpanElement>("[data-num]")!;
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          root.current!.style.display = "none";
        },
      });
      tl.to(counter, {
        v: 100,
        duration: 2.4,
        ease: "power2.inOut",
        onUpdate: () => {
          num.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .to("[data-bar]", { scaleX: 1, duration: 2.4, ease: "power2.inOut" }, 0)
        .to(
          "[data-words]",
          { yPercent: -100 * (WORDS.length - 1), duration: 2.4, ease: "steps(" + (WORDS.length - 1) + ")" },
          0,
        )
        .to("[data-fade]", { opacity: 0, y: -20, duration: 0.5, stagger: 0.05, ease: "power2.in" })
        .add(() => markLoaded(), "-=0.1")
        .to(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" },
          "-=0.2",
        );
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#070708] p-6 md:p-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-fade className="flex justify-between font-mono text-xs uppercase tracking-widest text-muted">
        <span>Necstak® Technologies</span>
        <span>Compiling experience</span>
      </div>
      <div data-fade className="h-[1.1em] overflow-hidden text-5xl md:text-8xl">
        <div data-words className="serif italic">
          {WORDS.map((w) => (
            <div key={w} className="h-[1.1em] leading-[1.1em]">{w}</div>
          ))}
        </div>
      </div>
      <div data-fade>
        <div className="flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Est. 2016 — Worldwide</span>
          <span data-num className="text-7xl font-medium tabular-nums leading-none tracking-tighter md:text-[10rem]">000</span>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div data-bar className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </div>
  );
}
