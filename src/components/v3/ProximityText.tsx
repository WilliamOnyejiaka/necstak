"use client";
import { useEffect, useRef } from "react";

/** Letters thicken & widen as the cursor approaches (variable-font axes). */
export default function ProximityText({
  text,
  className = "",
  radius = 260,
}: {
  text: string;
  className?: string;
  radius?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const chars = Array.from(ref.current!.querySelectorAll<HTMLSpanElement>("[data-c]"));
    const m = { x: -9999, y: -9999 };
    const cur = chars.map(() => 0);
    let raf = 0;
    const move = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; };
    window.addEventListener("pointermove", move);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      chars.forEach((c, i) => {
        const b = c.getBoundingClientRect();
        const d = Math.hypot(m.x - (b.left + b.width / 2), m.y - (b.top + b.height / 2));
        const t = Math.max(0, 1 - d / radius);
        cur[i] += (t - cur[i]) * 0.18;
        const k = cur[i];
        c.style.fontVariationSettings = `"wght" ${560 + k * 240}, "wdth" ${88 + k * 12}`;
        c.style.transform = `translateY(${-k * 4}px)`;
      });
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [radius]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} data-c className="inline-block will-change-transform" style={{ fontVariationSettings: '"wght" 560, "wdth" 88' }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
