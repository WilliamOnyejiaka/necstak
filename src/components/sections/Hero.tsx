"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onLoaded } from "@/lib/loaded";
import ShaderBg from "../ShaderBg";

const TITLE = "NECSTAK".split("");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set("[data-char]", { yPercent: 115, rotate: 8 });
      gsap.set("[data-line]", { yPercent: 110 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 20 });
      gsap.set("[data-canvas]", { scale: 1.25, opacity: 0 });

      // resolve elements now: onLoaded fires inside another GSAP context's callback
      const q = gsap.utils.selector(root);
      const off = onLoaded(() => {
        gsap
          .timeline({ delay: 0.3 })
          .to(q("[data-canvas]"), { scale: 1, opacity: 1, duration: 2.4, ease: "expo.out" }, 0)
          .to(q("[data-char]"), { yPercent: 0, rotate: 0, duration: 1.6, ease: "expo.out", stagger: 0.07 }, 0.1)
          .to(q("[data-line]"), { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.1 }, 0.5)
          .to(q("[data-hero-fade]"), { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.9);
      });

      // scroll-out: title spreads & lifts, content parallaxes
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-title]", { yPercent: -40, scale: 0.92, ease: "none", scrollTrigger: st });
      gsap.to("[data-char]", {
        x: (i) => (i - (TITLE.length - 1) / 2) * 18,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to("[data-sub]", { yPercent: -120, opacity: 0, ease: "none", scrollTrigger: st });
      gsap.to("[data-canvas-wrap]", { yPercent: 30, ease: "none", scrollTrigger: st });
      return off;
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <div data-canvas-wrap className="absolute inset-0">
        <div data-canvas className="h-full w-full">
          <ShaderBg />
        </div>
      </div>
      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-8 md:px-10 md:pb-10">
        <div data-sub className="mb-8 grid gap-8 md:mb-4 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-1">
            <p className="text-3xl leading-[1.05] tracking-tight md:text-5xl">
              <span className="line-mask"><span data-line className="block">We engineer mobile apps,</span></span>
              <span className="line-mask"><span data-line className="block serif italic text-accent">websites &amp; APIs</span></span>
              <span className="line-mask"><span data-line className="block">that scale with your&nbsp;ambition.</span></span>
            </p>
          </div>
          <div data-hero-fade className="flex items-end gap-6 font-mono text-xs uppercase tracking-widest text-muted md:col-span-4 md:col-start-9 md:justify-end">
            <span>( Software agency )</span>
            <span>Est. 2016</span>
          </div>
        </div>
        <h1
          data-title
          aria-label="Necstak"
          className="flex origin-bottom justify-between overflow-hidden text-[19.5vw] font-semibold leading-[0.78] tracking-[-0.06em]"
        >
          {TITLE.map((c, i) => (
            <span key={i} data-char className="inline-block">
              {c}
            </span>
          ))}
        </h1>
        <div data-hero-fade className="mt-6 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
          <span className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Taking new projects — Q1 2027
          </span>
          <span className="flex items-center gap-2">
            Scroll
            <span className="inline-block h-6 w-px overflow-hidden bg-line">
              <span className="block h-full w-full animate-[scrollcue_1.6s_ease-in-out_infinite] bg-fg" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
