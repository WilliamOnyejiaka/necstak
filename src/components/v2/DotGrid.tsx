"use client";
import { useEffect, useRef } from "react";

/** Canvas dot matrix: dots swell & turn blue near the cursor, with a slow ambient wave. */
export default function DotGrid({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const GAP = 26;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onMove = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      m.tx = e.clientX - b.left;
      m.ty = e.clientY - b.top;
    };
    const onLeave = () => { m.tx = -9999; m.ty = -9999; };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      m.x += (m.tx - m.x) * 0.12;
      m.y += (m.ty - m.y) * 0.12;
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - m.x, dy = y - m.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const f = Math.max(0, 1 - d / 180);
          const wave = (Math.sin(x * 0.012 + t * 0.0012) + Math.cos(y * 0.014 - t * 0.001)) * 0.25 + 0.5;
          const r = 0.9 + wave * 0.4 + f * 2.6;
          // push dots away from cursor
          const px = x + (d > 0 ? (dx / d) * f * 14 : 0);
          const py = y + (d > 0 ? (dy / d) * f * 14 : 0);
          ctx.fillStyle = f > 0.02 ? `rgba(43,61,255,${0.25 + f * 0.75})` : `rgba(11,11,12,${0.06 + wave * 0.06})`;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
}
