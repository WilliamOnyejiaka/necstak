"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onLoaded } from "@/lib/loaded";
import { useLenis } from "./SmoothScroll";
import RollText from "./RollText";
import Magnetic from "./Magnetic";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--:--"}</span>;
}

export default function Nav() {
  const root = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useGSAP(
    () => {
      gsap.set("[data-nav-item]", { yPercent: -120 });
      const items = gsap.utils.toArray("[data-nav-item]", root.current);
      const off = onLoaded(() =>
        gsap.to(items, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.06, delay: 0.6 }),
      );
      tl.current = gsap
        .timeline({ paused: true })
        .to(overlay.current, { clipPath: "circle(150% at 95% 4%)", duration: 1, ease: "expo.inOut" })
        .from("[data-menu-link]", { yPercent: 120, rotate: 6, duration: 1, stagger: 0.07, ease: "expo.out" }, "-=0.45")
        .from("[data-menu-meta]", { opacity: 0, y: 20, duration: 0.6, stagger: 0.05 }, "-=0.7");
      return off;
    },
    { scope: root },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      tl.current.timeScale(1).play();
      lenis?.stop();
    } else {
      tl.current.timeScale(1.6).reverse();
      lenis?.start();
    }
  }, [open, lenis]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    if (lenis) setTimeout(() => lenis.scrollTo(el, { duration: 1.8 }), 350);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header ref={root}>
      <nav className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-6 py-5 text-fg mix-blend-difference md:px-10">
        <div className="overflow-hidden">
          <a
            data-nav-item
            href="#top"
            onClick={(e) => { e.preventDefault(); go("#top"); }}
            className="block text-lg font-semibold tracking-tight"
          >
            <RollText>Necstak©</RollText>
          </a>
        </div>
        <div className="hidden overflow-hidden font-mono text-xs uppercase tracking-widest md:block">
          <span data-nav-item className="block">Lagos / Remote — <Clock /></span>
        </div>
        <ul className="hidden gap-8 text-sm md:flex">
          {LINKS.map((l) => (
            <li key={l.href} className="overflow-hidden">
              <a data-nav-item className="block" href={l.href} onClick={(e) => { e.preventDefault(); go(l.href); }}>
                <RollText>{l.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden md:hidden">
          <button data-nav-item onClick={() => setOpen((o) => !o)} className="block text-sm">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* desktop floating menu button */}
      <div className="fixed right-6 top-20 z-[75] hidden md:right-10 md:block">
        <Magnetic>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="group flex h-16 w-16 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-500 hover:scale-110"
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-full bg-bg transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-full bg-bg transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
            </span>
          </button>
        </Magnetic>
      </div>

      <div
        ref={overlay}
        className="fixed inset-0 z-[72] flex flex-col justify-between bg-accent px-6 pb-10 pt-28 text-black md:px-10"
        style={{ clipPath: "circle(0% at 95% 4%)" }}
      >
        <ul className="space-y-1">
          {LINKS.map((l, i) => (
            <li key={l.href} className="line-mask">
              <a
                data-menu-link
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href); }}
                className="group flex items-baseline gap-4 text-[15vw] font-medium leading-[0.9] tracking-tighter md:text-[9vw]"
              >
                <span className="font-mono text-sm tracking-normal">0{i + 1}</span>
                <span className="transition-[font-style,letter-spacing] duration-500 group-hover:italic group-hover:serif">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-between gap-6 font-mono text-xs uppercase tracking-widest">
          <span data-menu-meta>ibekweprecious64561@gmail.com</span>
          <span data-menu-meta>Instagram — Dribbble — LinkedIn</span>
          <span data-menu-meta>© 2026 Necstak Technologies</span>
        </div>
      </div>
    </header>
  );
}
