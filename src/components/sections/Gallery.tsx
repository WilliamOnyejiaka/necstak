"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROJECTS } from "@/lib/data";
import Art from "../Art";

const COLS = [
  { speed: -0.35, items: [0, 3, 1, 4, 2] },
  { speed: 0.35, items: [2, 4, 0, 3, 1] },
  { speed: -0.6, items: [4, 1, 3, 0, 2] },
  { speed: 0.2, items: [1, 2, 4, 3, 0] },
];

/** Multi-speed parallax columns with a blended headline floating above. */
export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-col]").forEach((col) => {
        const s = Number(col.dataset.speed);
        gsap.fromTo(
          col,
          { yPercent: -s * 40 },
          { yPercent: s * 40, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      gsap.fromTo(
        "[data-gal-title]",
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "center center", scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[160vh] overflow-hidden">
      <div className="absolute inset-x-0 -top-[20%] grid grid-cols-2 gap-4 px-4 md:grid-cols-4 md:gap-6 md:px-6">
        {COLS.map((c, ci) => (
          <div key={ci} data-col data-speed={c.speed} className={`flex flex-col gap-4 md:gap-6 ${ci > 1 ? "hidden md:flex" : ""}`}>
            {c.items.map((pi, k) => (
              <div key={k} className={`overflow-hidden rounded-md ${k % 2 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                <Art palette={PROJECTS[pi].palette} shape={PROJECTS[pi].shape} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none sticky top-0 flex h-screen items-center justify-center">
        <h2 data-gal-title className="text-center text-[14vw] font-semibold leading-[0.85] tracking-[-0.06em] mix-blend-difference">
          Built to
          <br />
          <span className="serif font-normal italic">scale</span>
        </h2>
      </div>
    </section>
  );
}
