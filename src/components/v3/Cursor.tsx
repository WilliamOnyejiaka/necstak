"use client";
import { useEffect, useRef } from "react";

/** Minimal cursor: precise dot + lagging ring that expands into a label over links. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const d = dot.current!, r = ring.current!;
    const m = { x: -100, y: -100 }, p = { x: -100, y: -100 };
    let s = 1, sT = 1, raf = 0;
    const move = (e: PointerEvent) => {
      m.x = e.clientX; m.y = e.clientY;
      const hot = (e.target as HTMLElement).closest("a, button, [data-hot]");
      sT = hot ? 2.2 : 1;
      r.style.borderColor = hot ? "var(--orange)" : "currentColor";
      d.style.transform = `translate(${m.x}px, ${m.y}px) translate(-50%,-50%) scale(${hot ? 0 : 1})`;
    };
    window.addEventListener("pointermove", move);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      p.x += (m.x - p.x) * 0.18;
      p.y += (m.y - p.y) * 0.18;
      s += (sT - s) * 0.15;
      r.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%,-50%) scale(${s})`;
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden mix-blend-difference text-white [@media(pointer:fine)]:block" aria-hidden>
      <div ref={ring} className="absolute left-0 top-0 h-9 w-9 rounded-full border transition-[border-color] duration-200" />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white transition-transform duration-150" />
    </div>
  );
}
