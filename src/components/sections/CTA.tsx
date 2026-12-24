"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Magnetic from "../Magnetic";

/** Pinned section: a circle expands to fill the viewport, then the headline rises. */
export default function CTA() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=150%", scrub: 1, pin: true },
      });
      tl.fromTo("[data-circle]", { scale: 0.05 }, { scale: 1, ease: "power2.inOut", duration: 1 })
        .from("[data-cta-line]", { yPercent: 110, stagger: 0.12, ease: "expo.out", duration: 0.6 }, 0.55)
        .from("[data-cta-btn]", { scale: 0, rotate: -90, ease: "back.out(1.6)", duration: 0.4 }, 0.85);
    },
    { scope: root },
  );

  return (
    <section id="contact" ref={root} className="relative h-screen overflow-hidden">
      <div
        data-circle
        className="absolute left-1/2 top-1/2 aspect-square w-[150vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-black">
        <h2 className="text-[13vw] font-semibold leading-[0.85] tracking-[-0.06em] md:text-[10vw]">
          <span className="line-mask"><span data-cta-line className="block">Let’s build</span></span>
          <span className="line-mask"><span data-cta-line className="block serif font-normal italic">your next</span></span>
          <span className="line-mask"><span data-cta-line className="block">big thing</span></span>
        </h2>
        <div data-cta-btn className="mt-12">
          <Magnetic strength={0.5}>
            <a
              href="mailto:ibekweprecious64561@gmail.com"
              data-cursor="Mail"
              className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-black text-sm font-medium uppercase tracking-widest text-fg md:h-48 md:w-48"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-accent-2 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <span className="relative">Start a project</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
