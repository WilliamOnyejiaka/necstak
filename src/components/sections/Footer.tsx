"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import RollText from "../RollText";

/** Sticky "curtain reveal" footer: content above scrolls away to uncover it. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-foot-inner]",
        { yPercent: -40 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
      gsap.from("[data-foot-char]", {
        yPercent: 100,
        stagger: 0.04,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 40%" },
      });
    },
    { scope: root },
  );

  const cols = [
    { h: "Socials", l: ["Instagram", "Dribbble", "LinkedIn", "Behance"] },
    { h: "Company", l: ["About", "Careers", "Blog", "Case studies"] },
  ];

  return (
    <footer ref={root} className="relative h-[90vh] overflow-hidden bg-[#070708]">
      <div data-foot-inner className="flex h-full flex-col justify-between px-6 pb-6 pt-24 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-3xl leading-tight tracking-tight md:text-4xl">
              Have a product in mind? <span className="serif italic text-accent">Let’s ship it.</span>
            </p>
            <a href="mailto:ibekweprecious64561@gmail.com" className="mt-6 inline-block border-b border-fg pb-1 text-xl">
              <RollText>ibekweprecious64561@gmail.com</RollText>
            </a>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="md:col-span-2">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">{c.h}</p>
              <ul className="space-y-2">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#top"><RollText>{x}</RollText></a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Newsletter</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex border-b border-line">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent py-3 outline-none placeholder:text-muted"
              />
              <button className="px-2 text-xl transition-transform hover:translate-x-1">→</button>
            </form>
          </div>
        </div>
        <div>
          <div aria-label="Necstak" className="flex justify-between overflow-hidden text-[21vw] font-semibold leading-[0.8] tracking-[-0.07em]">
            {"NECSTAK".split("").map((c, i) => (
              <span key={i} data-foot-char className="inline-block">{c}</span>
            ))}
          </div>
          <div className="mt-6 flex justify-between font-mono text-xs uppercase tracking-widest text-muted">
            <span>© 2026 Necstak Technologies</span>
            <span>Mobile · Web · APIs · Data</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
