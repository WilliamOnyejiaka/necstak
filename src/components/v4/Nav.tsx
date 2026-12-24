"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "../SmoothScroll";
import { useBooted } from "../v2/useBooted";

const LINKS = [["Capabilities", "#capabilities"], ["Work", "#work"], ["Projects", "#projects"], ["Engage", "#engage"], ["Contact", "#contact"]] as const;

/** Glass capsule nav that hides on scroll-down, returns on scroll-up; animated active pill. */
export default function Nav() {
  const booted = useBooted();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300);
  });
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  const go = (h: string) => {
    const el = document.querySelector<HTMLElement>(h);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.8 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: !booted || (mounted && hidden) ? -100 : 0, opacity: booted ? 1 : 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed inset-x-0 top-5 z-[90] flex justify-center px-4"
    >
      <nav className="glass flex items-center gap-1 rounded-full p-1.5 pl-5 text-sm shadow-[0_10px_40px_-10px_rgba(123,92,255,0.5)]">
        <a href="#top" onClick={(e) => { e.preventDefault(); go("#top"); }} className="syne mr-3 flex items-center gap-2 font-bold">
          <span className="h-4 w-4 rounded-full bg-[conic-gradient(#36d6ff,#7b5cff,#ff5ec4,#36d6ff)]" />
          Necstak
        </a>
        <ul className="relative hidden md:flex" onMouseLeave={() => setHover(null)}>
          {LINKS.map(([l, h], i) => (
            <li key={h} className="relative">
              {hover === i && (
                <motion.span layoutId="v4pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <a href={h} onMouseEnter={() => setHover(i)} onClick={(e) => { e.preventDefault(); go(h); }} className="relative block px-4 py-2 text-white/80 transition-colors hover:text-white">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" onClick={(e) => { e.preventDefault(); go("#contact"); }} className="spin-border ml-2 rounded-full bg-white/5 px-5 py-2 font-medium">
          Let’s talk
        </a>
      </nav>
    </motion.header>
  );
}
