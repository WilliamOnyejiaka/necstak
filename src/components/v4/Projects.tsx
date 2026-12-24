"use client";
import ProjectGallery, { type GalleryTheme } from "../shared/ProjectGallery";
import type { Category } from "@/lib/projects";

const GLYPH: Record<Category, string> = { Mobile: "◱", Web: "◎", API: "⟁", Data: "◈" };

const theme: GalleryTheme = {
  sectionClass: "relative px-6 py-32 md:px-12",
  header: (
    <div className="mx-auto mb-12 max-w-7xl text-center">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/50">Project archive</p>
      <h2 className="syne text-5xl font-bold tracking-tight md:text-7xl">
        Explore the <span className="grad-text">constellation</span>
      </h2>
    </div>
  ),
  tabs: "glass mx-auto mb-14 flex w-fit flex-wrap justify-center gap-1 rounded-full p-1.5 text-sm",
  tab: (a) => `rounded-full px-5 py-2 transition-colors ${a ? "text-white" : "text-white/60 hover:text-white"}`,
  tabPill: "rounded-full bg-[linear-gradient(90deg,rgba(54,214,255,0.35),rgba(123,92,255,0.5),rgba(255,94,196,0.35))] shadow-[0_0_20px_rgba(123,92,255,0.5)]",
  grid: "mx-auto grid max-w-7xl auto-rows-[340px] gap-5 md:grid-cols-3",
  span: (i) => (i % 5 === 0 ? "md:col-span-2" : ""),
  card: (p) => (
    <div data-hot className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
      <div className="absolute inset-0 opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100" style={{ background: p.gradient }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.35),transparent_45%)]" />
      <span className="absolute -right-6 -top-10 select-none text-[220px] leading-none text-white/15 transition-transform duration-700 group-hover:rotate-12">{GLYPH[p.category]}</span>
      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-[#05060f]/55 p-5 backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/60">
          <span>{p.category}</span><span>{p.status}</span>
        </div>
        <h3 className="syne mt-2 text-2xl font-bold">{p.title}</h3>
        <div className="mt-1 grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm text-white/70">{p.metric.value} — {p.metric.label}</p>
        </div>
      </div>
    </div>
  ),
  overlay: "bg-[#05060f]/75 backdrop-blur-md",
  modal: "rounded-[2rem] border border-white/10 bg-[#0a0b18] text-[#e9ebff] shadow-[0_0_120px_-20px_rgba(123,92,255,0.6)]",
  modalContent: (p, close) => (
    <div>
      <div className="relative h-56 overflow-hidden md:h-72" style={{ background: p.gradient }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
        <span className="absolute -bottom-16 right-6 text-[280px] leading-none text-white/20">{GLYPH[p.category]}</span>
        <div className="absolute bottom-6 left-6 md:left-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/80">{p.client} · {p.status}</p>
          <h3 className="syne text-5xl font-bold text-white md:text-6xl">{p.title}</h3>
        </div>
        <button onClick={close} className="glass absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full text-xl transition-transform hover:rotate-90">×</button>
      </div>
      <div className="grid gap-10 p-6 md:grid-cols-5 md:p-10">
        <div className="md:col-span-3">
          <p className="text-lg text-white/70">{p.summary}</p>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/40">What we did</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {p.did.map((d) => (
              <li key={d} className="glass rounded-2xl p-4 text-sm"><span className="mr-2 text-[#7dffb2]">✦</span>{d}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <div className="spin-border rounded-3xl bg-[#0d0f22] p-6">
            <p className="syne grad-text text-6xl font-bold">{p.metric.value}</p>
            <p className="mt-1 text-white/60">{p.metric.label}</p>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/40">Highlights</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => <span key={s} className="glass rounded-full px-3 py-1 text-sm">{s}</span>)}
          </div>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="spin-border mt-8 inline-flex rounded-full px-6 py-3 text-sm font-medium">Visit live site ↗</a>}
        </div>
      </div>
    </div>
  ),
};

export default function Projects() {
  return <ProjectGallery theme={theme} uid="v4" />;
}
