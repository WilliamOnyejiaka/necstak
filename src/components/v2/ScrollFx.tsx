"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Page-wide scroll choreography:
 * - Framer: spring-smoothed progress bar pinned under the menubar.
 * - GSAP: section headings wipe up from a mask and labels slide in, scrubbed
 *   to scroll position so they move with the reader rather than on a timer.
 */
export default function ScrollFx() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useGSAP(() => {
    const heads = gsap.utils.toArray<HTMLElement>(".v2 section h2").filter((h) => !h.closest("#work"));
    heads.forEach((h) => {
      gsap.fromTo(
        h,
        { yPercent: 35, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
        {
          yPercent: 0, opacity: 1, clipPath: "inset(0% 0% -20% 0%)", ease: "power2.out",
          scrollTrigger: { trigger: h, start: "top 95%", end: "top 60%", scrub: 0.6 },
        },
      );
    });
    gsap.utils.toArray<HTMLElement>(".v2 section .label").forEach((l) => {
      gsap.fromTo(l, { x: -24, opacity: 0 }, {
        x: 0, opacity: 1, ease: "power2.out",
        scrollTrigger: { trigger: l, start: "top 95%", end: "top 70%", scrub: 0.6 },
      });
    });
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[85] h-[2px] origin-left bg-[var(--blue)]"
    />
  );
}
