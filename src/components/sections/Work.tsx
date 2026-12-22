"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROJECTS } from "@/lib/data";
import Art from "../Art";

/** Pinned horizontal scroll gallery with inner-image parallax. */
export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = root.current!.querySelector<HTMLDivElement>("[data-htrack]")!;
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: "top top",
            end: () => "+=" + dist(),
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          const inner = card.querySelector("[data-inner]");
          gsap.fromTo(
            inner,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.from(card.querySelectorAll("[data-meta]"), {
            yPercent: 100,
            opacity: 0,
            stagger: 0.06,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%" },
          });
        });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          gsap.from(card, { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="relative overflow-hidden bg-bg">
      <div className="flex min-h-screen flex-col justify-center py-24 md:h-screen md:py-0">
        <div className="mb-10 flex items-end justify-between px-6 md:absolute md:left-0 md:right-0 md:top-24 md:mb-0 md:px-10">
          <h2 className="text-5xl font-medium tracking-tighter md:text-7xl">
            Selected <span className="serif italic text-accent">work</span>
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">( 02 ) — 2024—2026</span>
        </div>
        <div data-htrack className="flex flex-col gap-16 px-6 md:mt-24 md:w-max md:flex-row md:items-center md:gap-[5vw] md:px-10 md:pl-[30vw]">
          {PROJECTS.map((p, i) => (
            <a
              key={p.title}
              href="#contact"
              data-card
              data-cursor="View"
              className={`group block shrink-0 md:w-[38vw] ${i % 2 ? "md:mt-[14vh]" : "md:-mt-[10vh]"}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[4/3]">
                <div data-inner className="absolute inset-[-14%] transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[0.94]">
                  <Art palette={p.palette} shape={p.shape} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-[7vw] font-semibold tracking-tighter mix-blend-difference md:text-[5vw]">{p.title}</span>
                </div>
                <span className="absolute left-4 top-4 font-mono text-xs text-white/80">0{i + 1}</span>
              </div>
              <div className="mt-5 flex items-start justify-between overflow-hidden">
                <div className="overflow-hidden">
                  <h3 data-meta className="text-2xl font-medium tracking-tight md:text-3xl">{p.client}</h3>
                </div>
                <div className="flex gap-2 overflow-hidden">
                  {p.tags.map((t) => (
                    <span key={t} data-meta className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
          <div className="flex shrink-0 items-center md:w-[30vw]">
            <a href="#contact" data-cursor="Talk" className="group text-5xl font-medium leading-none tracking-tighter md:text-[5vw]">
              Your project
              <br />
              <span className="serif italic text-accent transition-all duration-500 group-hover:pl-6">could be next →</span>
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-10 right-10 hidden h-px bg-line md:block">
          <div data-progress className="h-full origin-left scale-x-0 bg-fg" />
        </div>
      </div>
    </section>
  );
}
