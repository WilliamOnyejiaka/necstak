"use client";
import { useEffect } from "react";

/** Watches [data-bg] sections and tweens the page background/foreground colours. */
export default function BgShift() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v3");
    if (!root) return;
    const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-bg]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          root.style.setProperty("--c-bg", el.dataset.bg!);
          root.style.setProperty("--c-fg", el.dataset.fg ?? "#161214");
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
