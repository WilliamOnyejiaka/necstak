"use client";
import ProjectGallery, { type GalleryTheme } from "../shared/ProjectGallery";
import { PROJECT_LIST } from "@/lib/projects";

const num = (slug: string) => String(PROJECT_LIST.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
const theme: GalleryTheme = {
  sectionData: { "data-theme": "dark" },
  sectionClass: "border-b border-[var(--rule)] px-5 py-28 md:px-8 md:py-36",
  header: (
    <div className="mx-auto mb-12 grid max-w-7xl gap-6 md:grid-cols-12">
      <p className="label md:col-span-3">Project index</p>
      <div className="md:col-span-9">
        <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">All projects</h2>
        <p className="mt-5 max-w-lg text-lg text-[var(--muted)]">Everything we’ve shipped and what’s in progress. Filter by type and open any project for details and a live link.</p>
      </div>
    </div>
  ),
  tabs: "mx-auto mb-8 flex max-w-7xl flex-wrap gap-1 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-1 text-sm w-fit md:mx-[max(0px,calc((100%-80rem)/2))]",
  tab: (a) => `rounded-lg px-4 py-2 transition-colors ${a ? "text-[var(--paper)]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`,
  tabPill: "rounded-lg bg-[var(--ink)]",
  grid: "mx-auto max-w-7xl overflow-hidden rounded-[20px] border border-[var(--rule)] bg-[var(--surface)]",
  card: (p) => (
    <div className="group grid grid-cols-12 items-center gap-4 border-b border-[var(--rule)] px-5 py-5 transition-colors duration-300 hover:bg-[var(--blue-soft)] md:px-6">
      <span className="mono col-span-2 text-xs text-[var(--muted)] md:col-span-1">{num(p.slug)}</span>
      <span className="col-span-10 flex items-center gap-4 md:col-span-4">
        <span className="h-9 w-9 shrink-0 rounded-[10px] border border-[var(--rule)] transition-transform duration-500 group-hover:rotate-12" style={{ background: p.color }} />
        <span>
          <span className="block text-lg font-semibold tracking-tight md:text-xl">{p.title}</span>
          <span className="block text-sm text-[var(--muted)]">{p.client}</span>
        </span>
      </span>
      <span className="col-span-4 md:col-span-2">
        <span className="rounded-md bg-[var(--rule)] px-2 py-1 text-xs">{p.category}</span>
      </span>
      <span className="mono col-span-4 hidden truncate text-xs text-[var(--muted)] md:col-span-3 md:block">{p.url ? p.url.replace("https://", "") : "Not yet on the stores"}</span>
      <span className="col-span-8 flex items-center justify-end gap-4 text-sm md:col-span-2">
        <span className="text-[var(--muted)]">{p.status}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--rule)] transition-all duration-300 group-hover:border-[var(--blue)] group-hover:bg-[var(--blue)] group-hover:text-white">→</span>
      </span>
    </div>
  ),
  overlay: "bg-[#0b0b0c]/40 backdrop-blur-sm",
  modal: "rounded-[24px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.5)]",
  modalContent: (p, close) => (
    <div>
      <div className="flex items-center justify-between border-b border-[var(--rule)] px-6 py-4 text-sm">
        <span className="text-[var(--muted)]">{p.category} · {p.status}</span>
        <button onClick={close} className="rounded-lg border border-[var(--rule)] px-3 py-1.5 text-sm transition-colors hover:bg-[var(--rule)]">Close <span className="mono text-xs text-[var(--muted)]">Esc</span></button>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden p-8 md:p-10" style={{ background: p.palette.bg, color: p.palette.c }}>
          <span className="text-sm opacity-80">{p.client}</span>
          <div className="relative">
            <p className="text-7xl font-semibold tracking-[-0.05em] md:text-8xl" style={{ color: p.palette.a }}>{p.metric.value}</p>
            <p className="mt-2 opacity-80">{p.metric.label}</p>
          </div>
          <div className="stripe pointer-events-none absolute inset-0 opacity-[0.06]" />
        </div>
        <div className="p-8 md:p-10">
          <h3 className="text-4xl font-semibold tracking-[-0.03em]">{p.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{p.summary}</p>
          <p className="mono mt-8 text-xs text-[var(--muted)]">Scope</p>
          <ul className="mt-2">
            {p.did.map((d) => (
              <li key={d} className="flex items-center gap-3 border-t border-[var(--rule)] py-2.5 text-sm"><span className="text-[var(--blue)]">✓</span>{d}</li>
            ))}
          </ul>
          <p className="mono mt-6 text-xs text-[var(--muted)]">Highlights</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.stack.map((s) => <span key={s} className="mono rounded-md bg-[var(--rule)] px-2 py-1 text-xs">{s}</span>)}
          </div>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]">Visit live site ↗</a>}
        </div>
      </div>
    </div>
  ),
};

export default function Projects() {
  return <ProjectGallery theme={theme} uid="v2" />;
}
