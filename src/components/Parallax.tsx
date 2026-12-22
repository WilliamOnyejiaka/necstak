"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Moves children vertically relative to scroll. speed > 0 = slower (lags), < 0 = faster. */
export default function Parallax({
  children,
  speed = 0.2,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      { y: () => -speed * window.innerHeight * 0.5 },
      {
        y: () => speed * window.innerHeight * 0.5,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      },
    );
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
