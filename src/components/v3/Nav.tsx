"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "../SmoothScroll";
import { useBooted } from "../v2/useBooted";

const LINKS = [
  ["Services", "#services"],
  ["Work", "#projects"],
  ["Process", "#process"],
  ["Clients", "#love"],
] as const;

/** Clean top bar that condenses into a floating frosted bar once you scroll. */
export default function Nav() {
  const booted = useBooted();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 60));

  const go = (h: string) => {
    setOpen(false);
    const el = document.querySelector<HTMLElement>(h);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={booted ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed inset-x-0 top-0 z-[90] px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 text-[var(--ink3)] transition-all duration-500 ${
          scrolled ? "border border-black/10 bg-[#f5f2ec]/80 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.3)] backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <a href="#top" onClick={(e) => { e.preventDefault(); go("#top"); }} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--orange)]" />
          necstak
        </a>
        <div className="hidden items-center gap-8 text-sm md:flex">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="group relative py-1 text-black/70 transition-colors hover:text-black">
              {l}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </div>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); go("#contact"); }}
          className="group hidden items-center gap-2 rounded-full bg-[var(--ink3)] py-2 pl-5 pr-2 text-sm font-medium text-[var(--cream)] md:flex"
        >
          Start a project
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--orange)] transition-transform duration-300 group-hover:rotate-45">↗</span>
        </a>
        <button onClick={() => setOpen((o) => !o)} className="text-sm font-medium md:hidden" aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl border border-black/10 bg-[#f5f2ec] p-3 text-[var(--ink3)] shadow-xl md:hidden"
          >
            {[...LINKS, ["Contact", "#contact"] as const].map(([l, h]) => (
              <li key={h}>
                <a href={h} onClick={(e) => { e.preventDefault(); go(h); }} className="block rounded-2xl px-4 py-3 text-2xl font-semibold hover:bg-black/5">{l}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
