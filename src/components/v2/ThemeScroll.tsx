"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export const THEMES = {
  light: { "--paper": "#f7f7f5", "--surface": "#ffffff", "--ink": "#0b0b0c", "--muted": "#6b6b72", "--rule": "rgba(11,11,12,0.09)", "--blue": "#2b3dff", "--blue-soft": "#eef0ff" },
  lilac: { "--paper": "#e9ebf8", "--surface": "#ffffff", "--ink": "#0b0b0c", "--muted": "#5d6070", "--rule": "rgba(11,11,12,0.1)", "--blue": "#2b3dff", "--blue-soft": "#dfe3ff" },
  dark: { "--paper": "#0b0b0c", "--surface": "#161618", "--ink": "#f4f4f2", "--muted": "#8d8d96", "--rule": "rgba(255,255,255,0.1)", "--blue": "#5b6bff", "--blue-soft": "rgba(91,107,255,0.16)" },
  blue: { "--paper": "#2b3dff", "--surface": "#3a4bff", "--ink": "#ffffff", "--muted": "rgba(255,255,255,0.72)", "--rule": "rgba(255,255,255,0.22)", "--blue": "#d6ff5c", "--blue-soft": "rgba(255,255,255,0.14)" },
} as const;
export type Theme = keyof typeof THEMES;

/**
 * Every element with data-theme becomes a colour stop. When its top crosses
 * the middle of the viewport, GSAP tweens the CSS custom properties on the
 * .v2 root, so every var()-based colour on the page morphs together.
 */
export default function ThemeScroll() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v2");
    if (!root) return;
    const html = document.documentElement;
    let current: Theme | null = null;
    const apply = (t: Theme) => {
      if (t === current) return;
      current = t;
      gsap.to(root, { ...THEMES[t], duration: 0.9, ease: "power2.out", overwrite: "auto" });
      gsap.to([html, document.body], { backgroundColor: THEMES[t]["--paper"], duration: 0.9, ease: "power2.out", overwrite: "auto" });
    };
    const sections = gsap.utils.toArray<HTMLElement>("[data-theme]");
    const triggers = sections.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && apply(el.dataset.theme as Theme),
        onLeaveBack: () => i === 0 && apply(sections[0].dataset.theme as Theme),
      }),
    );
    apply((sections[0]?.dataset.theme as Theme) ?? "light");
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set([html, document.body], { clearProps: "backgroundColor" });
    };
  }, []);
  return null;
}
