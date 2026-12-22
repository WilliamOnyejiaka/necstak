"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Parallax from "../Parallax";
import Art from "../Art";
import { PROJECTS } from "@/lib/data";

const TEXT =
  "We are a senior team of engineers, designers and data people. We design, build and scale mobile apps, websites, APIs and databases — turning complex problems into software that feels effortless and never goes down.";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-para]", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from("[data-label]", {
        yPercent: 100,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="studio" ref={root} className="relative px-6 py-32 md:px-10 md:py-48">
      <Parallax speed={-0.6} className="pointer-events-none absolute right-[6%] top-[8%] hidden w-[16vw] md:block">
        <div className="aspect-[3/4] overflow-hidden rounded-sm"><Art {...PROJECTS[2]} /></div>
      </Parallax>
      <Parallax speed={0.5} className="pointer-events-none absolute bottom-[4%] left-[4%] hidden w-[12vw] md:block">
        <div className="aspect-square overflow-hidden rounded-full"><Art {...PROJECTS[0]} /></div>
      </Parallax>

      <div className="mb-12 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted">
        <span className="line-mask"><span data-label className="block">( 01 ) — Who we are</span></span>
      </div>
      <p data-para className="relative max-w-6xl text-[8vw] font-medium leading-[1.02] tracking-[-0.04em] md:text-[4.6vw]">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} data-word className={`inline-block pr-[0.25em] ${["effortless", "down.", "people."].includes(w) ? "serif italic text-accent" : ""}`}>
            {w}
          </span>
        ))}
      </p>
    </section>
  );
}
