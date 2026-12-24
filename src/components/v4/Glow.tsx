"use client";
import { useEffect, useRef } from "react";

/** Soft aurora light that follows the cursor + a crisp centre dot. */
export default function Glow() {
  const halo = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const h = halo.current!, d = dot.current!;
    const m = { x: innerWidth / 2, y: innerHeight / 2 };
    const p = { ...m };
    let hot = 0, hotT = 0, raf = 0;
    const move = (e: PointerEvent) => {
      m.x = e.clientX; m.y = e.clientY;
      hotT = (e.target as HTMLElement).closest("a, button, [data-hot]") ? 1 : 0;
      d.style.transform = `translate(${m.x}px, ${m.y}px) translate(-50%,-50%) scale(${1 + hotT * 2.5})`;
    };
    window.addEventListener("pointermove", move);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      p.x += (m.x - p.x) * 0.08;
      p.y += (m.y - p.y) * 0.08;
      hot += (hotT - hot) * 0.1;
      h.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%,-50%) scale(${1 + hot * 0.4})`;
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div
        ref={halo}
        className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full opacity-25 mix-blend-screen blur-[60px]"
        style={{ background: "conic-gradient(from 0deg, #7b5cff, #ff5ec4, #36d6ff, #7b5cff)" }}
      />
      <div ref={dot} className="absolute left-0 top-0 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(123,92,255,0.8)] transition-transform duration-200" />
    </div>
  );
}
