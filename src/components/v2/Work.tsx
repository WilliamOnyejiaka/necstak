"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Image from "next/image";

type Item = {
  name: string;
  cat: string;
  blurb: string;
  url?: string;
  img?: string;
  status: "Live" | "In development";
  facts: [string, string][];
  bg: string;
  fg: string;
};

const WORK: Item[] = [
  {
    name: "Alex Imports", cat: "E‑commerce · Website", url: "https://aleximports-home.vercel.app", img: "/work/alex-imports.jpg", status: "Live",
    blurb: "A multivendor marketplace connecting African vendors with buyers worldwide.",
    facts: [["Multivendor", "marketplace"], ["Website", "live on Vercel"]], bg: "#e9e7df", fg: "#0b0b0c",
  },
  {
    name: "BookiRides", cat: "Mobility · Website", url: "https://bookirides.com", img: "/work/bookirides-web.jpg", status: "Live",
    blurb: "Marketing site and waitlist for rides, deliveries and intercity bus seats in Aba.",
    facts: [["3‑in‑1", "ride · delivery · bus"], ["Waitlist", "now open"]], bg: "#0b0b0c", fg: "#fff",
  },
  {
    name: "Tutor Me", cat: "EdTech · AI web app", url: "https://tutor-me-nine.vercel.app", img: "/work/tutor-me.jpg", status: "Live",
    blurb: "Upload a PDF and get AI summaries, flashcards, quizzes and a chat with your notes.",
    facts: [["AI", "summaries & quizzes"], ["PDF chat", "learn from your files"]], bg: "#c9f56b", fg: "#0b0b0c",
  },
  {
    name: "BookiRides App", cat: "Mobility · Mobile app", status: "In development",
    blurb: "The rider app: book a ride, send a package or reserve a bus seat, with live tracking.",
    facts: [["Android & iOS", "native experience"], ["Coming soon", "Play Store & App Store"]], bg: "#f5dc1f", fg: "#0b0b0c",
  },
];

function Browser({ item }: { item: Item }) {
  return (
    <div className="theme-light mx-auto w-[88%] overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-2 border-b border-black/10 bg-[#f4f4f2] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mono ml-2 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[10px] text-black/55">{item.url?.replace("https://", "")}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={item.img!} alt={`${item.name} homepage`} fill sizes="(min-width: 768px) 46vw, 90vw" className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05]" />
      </div>
    </div>
  );
}

/** Rider app concept in BookiRides brand colours — the app is not public yet. */
function BookiPhone() {
  return (
    <div className="theme-light mx-auto w-[34%] min-w-[150px] max-w-[210px]">
      <div className="relative aspect-[9/19] rounded-[2.2rem] border-[8px] border-[#0b0b0c] bg-[#0b0b0c] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.6)]">
        <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0b0b0c]" />
        <div className="relative h-full overflow-hidden rounded-[1.7rem] bg-[#ecebe6]">
          <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <path d="M-5 30 H105 M-5 70 H105 M30 -5 V125 M72 -5 V125 M-5 100 L105 50" stroke="#fff" strokeWidth="5" fill="none" />
            <path d="M22 92 C 35 70, 50 72, 58 52 S 70 30, 78 24" stroke="#0b0b0c" strokeWidth="2.2" strokeDasharray="3 2.5" fill="none" />
            <circle cx="22" cy="92" r="4" fill="#f5dc1f" stroke="#0b0b0c" strokeWidth="1.5" />
            <circle cx="78" cy="24" r="4" fill="#0b0b0c" />
          </svg>
          <div className="absolute inset-x-2.5 top-7 flex items-center justify-between">
            <span className="flex items-center gap-1 rounded-full bg-[#0b0b0c] px-2 py-1 text-[9px] font-bold text-white">b<span className="inline-block h-1.5 w-3 rounded-full bg-[#f5dc1f]" />ki</span>
            <span className="rounded-full bg-white px-2 py-1 text-[8px] font-semibold shadow">Aba</span>
          </div>
          <div className="absolute inset-x-2 bottom-2 rounded-2xl bg-white p-2.5 shadow-lg">
            <div className="mb-2 flex gap-1 text-[8px] font-semibold">
              {["Ride", "Delivery", "Bus"].map((t, i) => (
                <span key={t} className={`flex-1 rounded-md py-1 text-center ${i === 0 ? "bg-[#0b0b0c] text-white" : "bg-black/5"}`}>{t}</span>
              ))}
            </div>
            <div className="space-y-1 text-[8px]">
              <div className="flex items-center gap-1.5 rounded-md bg-black/[0.04] px-2 py-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#f5dc1f] ring-1 ring-black" />Pickup location</div>
              <div className="flex items-center gap-1.5 rounded-md bg-black/[0.04] px-2 py-1.5"><span className="h-1.5 w-1.5 rounded-full bg-black" />Where are you going?</div>
            </div>
            <div className="mt-2 rounded-lg bg-[#f5dc1f] py-1.5 text-center text-[9px] font-bold">Book ride</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Sticky viewport + GSAP scrub: vertical scroll drives the track sideways.
 * Each cover's visual counter‑moves via containerAnimation for depth,
 * and a progress rail + counter follow along.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q(".h-track")[0] as HTMLElement;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(q(".h-rail"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
        });
        q(".h-card").forEach((card) => {
          gsap.fromTo(card.querySelector(".h-visual"), { xPercent: 18, rotate: 2 }, {
            xPercent: -18, rotate: -2, ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          });
          gsap.fromTo(card, { scale: 0.9, opacity: 0.5 }, {
            scale: 1, opacity: 1, ease: "power1.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true },
          });
        });
        ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} data-theme="light" className="relative border-b border-[var(--rule)] md:h-[420vh]">
      <div className="flex flex-col overflow-hidden py-24 md:sticky md:top-0 md:h-screen md:py-0">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 pt-6 md:px-8 md:pt-20">
          <div>
            <p className="label mb-4">Recent work</p>
            <h2 className="text-4xl font-semibold leading-[1] tracking-[-0.04em] md:text-5xl">
              Products we’ve built <span className="text-[var(--blue)]">and launched.</span>
            </h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="mono mb-2 flex justify-between text-xs text-[var(--muted)]"><span>01</span><span>04</span></div>
            <div className="h-[2px] overflow-hidden rounded-full bg-[var(--rule)]">
              <div className="h-rail h-full origin-left scale-x-0 bg-[var(--blue)]" />
            </div>
          </div>
        </div>


        <div className="relative z-10 flex flex-1 items-center">
          <div className="h-track flex w-full flex-col gap-10 px-5 pt-10 will-change-transform md:w-max md:flex-row md:gap-8 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pt-6">
            {WORK.map((p, i) => {
              const Tag = p.url ? "a" : "div";
              const link = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
              return (
                <Tag key={p.name} {...link} className="h-card group block w-full shrink-0 md:w-[58vw] lg:w-[46vw]">
                  <div className="relative h-[42vh] overflow-hidden rounded-[28px]" style={{ background: p.bg, color: p.fg }}>
                    <div className="h-visual absolute inset-0 flex items-center justify-center px-8 pb-4 pt-16">
                      <div className="w-full">{p.img ? <Browser item={p} /> : <BookiPhone />}</div>
                    </div>
                    <div className="absolute left-7 top-6 flex items-center gap-3 text-sm opacity-80"><span className="mono">0{i + 1}</span><span>{p.cat}</span></div>
                    <span className={`absolute right-7 top-5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${p.status === "Live" ? "bg-white/90 text-black" : "bg-black text-white"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${p.status === "Live" ? "bg-emerald-500" : "animate-[v2-pulse_2s_infinite] bg-[#f5dc1f]"}`} />
                      {p.status}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
                        {p.name}
                        {p.url && <span className="text-base text-[var(--muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--blue)]">↗</span>}
                      </h3>
                      <span className="mono truncate text-xs text-[var(--blue)]">{p.url ? p.url.replace("https://", "") : "Not yet on the stores"}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--muted)]">{p.blurb}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.facts.map(([v, l]) => (
                        <span key={l} className="rounded-md border border-[var(--rule)] px-2 py-1 text-xs"><b className="font-semibold">{v}</b> <span className="text-[var(--muted)]">· {l}</span></span>
                      ))}
                    </div>
                  </div>
                </Tag>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
