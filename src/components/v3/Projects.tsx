"use client";
import ProjectGallery, { type GalleryTheme } from "../shared/ProjectGallery";
import type { Category, Project } from "@/lib/projects";
import { IconApi, IconArrow, IconBrowser, IconDb, IconPhone } from "./Icons";

const CAT: Record<Category, { bg: string; fg: string; I: (p: { className?: string }) => React.ReactElement }> = {
  Mobile: { bg: "#6d5cff", fg: "#f5f2ec", I: IconPhone },
  Web: { bg: "#141213", fg: "#f5f2ec", I: IconBrowser },
  API: { bg: "#ff5b2e", fg: "#141213", I: IconApi },
  Data: { bg: "#d9d3c7", fg: "#141213", I: IconDb },
};

/** Abstract cover: category colour, oversized line icon, soft light and a metric badge. */
function Cover({ p, big = false }: { p: Project; big?: boolean }) {
  const c = CAT[p.category];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: c.bg, color: c.fg }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.28),transparent_55%)]" />
      <c.I className={`absolute -bottom-[12%] -right-[6%] opacity-25 transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-rotate-6 group-hover:scale-110 ${big ? "h-[120%]" : "h-[95%]"}`} />
      <div className="absolute left-6 top-6 flex items-center gap-2">
        <span className="dm rounded-full border border-current/30 px-3 py-1 text-[11px] uppercase">{p.category}</span>
      </div>
      <div className="absolute bottom-6 left-6">
        <p className={`font-semibold tracking-[-0.04em] ${big ? "text-7xl" : "text-5xl"}`}>{p.metric.value}</p>
        <p className="dm mt-1 text-[11px] uppercase opacity-75">{p.metric.label}</p>
      </div>
    </div>
  );
}

const theme: GalleryTheme = {
  sectionClass: "px-4 py-28 md:px-8 md:py-36",
  sectionData: { "data-bg": "#f5f2ec", "data-fg": "#141213" },
  header: (
    <div className="mx-auto mb-12 grid max-w-7xl gap-8 md:grid-cols-12">
      <p className="eyebrow md:col-span-3">02 — Selected work</p>
      <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.035em] md:col-span-9 md:text-7xl">
        Products we’ve designed, built <span className="text-[var(--orange)]">and scaled.</span>
      </h2>
    </div>
  ),
  tabs: "mx-auto mb-12 flex max-w-7xl flex-wrap gap-2",
  tab: (a) => `rounded-full border px-5 py-2 text-sm font-medium transition-colors ${a ? "border-[var(--ink3)] text-[var(--cream)]" : "border-black/15 hover:border-black/40"}`,
  tabPill: "rounded-full bg-[var(--ink3)]",
  grid: "mx-auto grid max-w-7xl gap-x-6 gap-y-12 md:grid-cols-2",
  card: (p) => (
    <div className="group">
      <div className="aspect-[16/11] overflow-hidden rounded-[28px]">
        <Cover p={p} />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
          <p className="mt-1 line-clamp-2 max-w-md text-black/60">{p.summary}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 transition-all duration-300 group-hover:border-[var(--ink3)] group-hover:bg-[var(--ink3)] group-hover:text-[var(--cream)]">
          <IconArrow className="h-5 w-5" />
        </span>
      </div>
      <p className="dm mt-3 text-xs uppercase text-black/45">{p.client} · {p.status}</p>
    </div>
  ),
  overlay: "bg-[#141213]/55 backdrop-blur-sm",
  modal: "rounded-[32px] bg-[var(--cream)] text-[var(--ink3)] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.5)]",
  modalContent: (p, close) => (
    <div className="grid md:grid-cols-5">
      <div className="relative min-h-[260px] md:col-span-2">
        <Cover p={p} big />
      </div>
      <div className="relative p-8 md:col-span-3 md:p-12">
        <button onClick={close} aria-label="Close" className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-xl transition-colors hover:bg-[var(--ink3)] hover:text-[var(--cream)]">×</button>
        <p className="eyebrow">{p.client} · {p.status}</p>
        <h3 className="mt-3 pr-14 text-5xl font-semibold leading-none tracking-[-0.035em]">{p.title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-black/70">{p.summary}</p>
        <p className="dm mt-8 text-xs uppercase text-black/45">Scope</p>
        <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {p.did.map((d) => (
            <li key={d} className="rule flex gap-3 border-t py-3 text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />{d}</li>
          ))}
        </ul>
        <p className="dm mt-6 text-xs uppercase text-black/45">Highlights</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="rounded-full bg-[var(--sand)] px-3 py-1 text-sm">{s}</span>)}
        </div>
        {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="mr-3 mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-medium transition-colors hover:border-[var(--orange)] hover:text-[var(--orange)]">Visit live site ↗</a>}
        <a href="#contact" onClick={close} className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--ink3)] py-2 pl-5 pr-2 text-sm font-medium text-[var(--cream)]">
          Discuss a similar project
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--orange)] transition-transform group-hover:rotate-45">↗</span>
        </a>
      </div>
    </div>
  ),
};

export default function Projects() {
  return <ProjectGallery theme={theme} uid="v3" />;
}
