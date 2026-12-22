"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

/** Infinite marquee whose speed, direction & skew react to scroll velocity. */
export default function Marquee({
  items,
  reverse = false,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current!.querySelector<HTMLDivElement>("[data-track]")!;
      const dir = reverse ? 1 : -1;
      let x = 0;
      let boost = 0;
      let sign = 1;
      const skewTo = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3" });
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          sign = v < 0 ? -1 : 1;
          boost = Math.min(Math.abs(v) / 120, 18);
          skewTo(gsap.utils.clamp(-12, 12, (v / 300) * dir * -1));
        },
      });
      const tick = () => {
        const half = track.scrollWidth / 2;
        x += (0.6 + boost) * dir * sign;
        boost *= 0.92;
        if (boost < 0.05) skewTo(0);
        x = gsap.utils.wrap(-half, 0, x);
        gsap.set(track, { x });
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: root },
  );

  const row = (
    <>
      {items.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center gap-[4vw] pr-[4vw]">
          <span className={i % 2 ? "serif italic" : "font-medium"}>{t}</span>
          <svg viewBox="0 0 24 24" className="h-[0.45em] w-[0.45em] shrink-0 animate-[spin_6s_linear_infinite] fill-accent">
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </span>
      ))}
    </>
  );

  return (
    <div ref={root} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div data-track className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  );
}
