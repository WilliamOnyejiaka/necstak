"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "../SmoothScroll";
import { useBooted } from "./useBooted";

const LINKS = [
  ["Services", "#services"],
  ["Platform", "#playground"],
  ["Process", "#process"],
  ["Work", "#work"],
  ["Projects", "#projects"],
] as const;

export default function Menubar() {
  const booted = useBooted();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={booted ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`fixed inset-x-0 top-0 z-[80] transition-[background,border-color,backdrop-filter] duration-300 ${scrolled ? "border-b border-[var(--rule)] bg-[var(--paper)]/80 backdrop-blur-xl" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" onClick={(e) => { e.preventDefault(); go("#top"); }} className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
          <span className="h-4 w-4 rounded-[4px] bg-[var(--blue)]" />
          Necstak
        </a>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="rounded-lg px-3 py-2 text-[var(--muted)] transition-colors hover:bg-[var(--rule)] hover:text-[var(--ink)]">
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <span className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <span className="h-1.5 w-1.5 animate-[v2-pulse_2s_infinite] rounded-full bg-emerald-500" />
            Booking Q1 2027
          </span>
          <a href="#contact" onClick={(e) => { e.preventDefault(); go("#contact"); }} className="rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--blue)] hover:text-white">
            Get in touch
          </a>
        </div>
        <button className="text-sm font-medium md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-[var(--rule)] bg-[var(--paper)] md:hidden">
            {[...LINKS, ["Contact", "#contact"] as const].map(([l, h]) => (
              <a key={h} href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="block border-b border-[var(--rule)] px-5 py-4 text-xl font-medium">
                {l}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
