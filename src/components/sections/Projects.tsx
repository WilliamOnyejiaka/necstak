"use client";
import ProjectGallery, { type GalleryTheme } from "../shared/ProjectGallery";
import Art from "../Art";

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

const theme: GalleryTheme = {
  sectionClass: "relative px-6 py-32 md:px-10 md:py-40",
  header: (
    <div className="mb-12 grid gap-8 md:grid-cols-12">
      <span className="font-mono text-xs uppercase tracking-widest text-muted md:col-span-3">( 02.5 ) — Archive</span>
      <h2 className="text-5xl font-medium leading-[0.95] tracking-tighter md:col-span-9 md:text-7xl">
        Every project, <span className="serif italic text-accent">every layer</span> of the stack.
      </h2>
    </div>
  ),
  tabs: "mb-14 flex flex-wrap gap-2",
  tab: (a) => `overflow-hidden rounded-full border px-5 py-2 text-sm transition-colors duration-300 ${a ? "border-accent text-black" : "border-line text-fg hover:border-fg"}`,
  tabPill: "rounded-full bg-accent",
  grid: "grid gap-x-6 gap-y-16 md:grid-cols-12",
  span: (i) => SPANS[i % SPANS.length],
  card: (p) => (
    <div data-cursor="View" className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]">
          <Art palette={p.palette} shape={p.shape} />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur">
          {p.category}
        </span>
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent p-5 transition-transform duration-500 group-hover:translate-y-0">
          <p className="text-3xl font-medium text-white">{p.metric.value} <span className="serif text-lg italic text-accent">{p.metric.label}</span></p>
        </div>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{p.title}</h3>
        <span className="font-mono text-xs text-muted">{p.status}</span>
      </div>
      <p className="mt-3 line-clamp-2 text-muted">{p.summary}</p>
    </div>
  ),
  overlay: "bg-black/70 backdrop-blur-sm",
  modal: "rounded-lg border border-line bg-[#0f0f10] text-fg",
  modalContent: (p, close) => (
    <div>
      <div className="relative h-[34vh] min-h-[220px]">
        <Art palette={p.palette} shape={p.shape} />
        <button onClick={close} data-cursor="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-fg text-xl text-bg transition-transform hover:rotate-90">×</button>
      </div>
      <div className="grid gap-10 p-6 md:grid-cols-12 md:p-10">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.client} · {p.category} · {p.status}</p>
          <h3 className="mt-3 text-5xl font-medium tracking-tighter md:text-6xl">{p.title}</h3>
          <p className="mt-6 text-lg text-muted">{p.summary}</p>
          <ul className="mt-8 space-y-3">
            {p.did.map((d) => (
              <li key={d} className="flex gap-3 border-t border-line pt-3"><span className="text-accent">✦</span>{d}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-6xl font-medium tracking-tighter text-accent">{p.metric.value}</p>
          <p className="serif text-xl italic">{p.metric.label}</p>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-muted">Highlights</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</span>)}
          </div>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="mr-3 mt-10 inline-block rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">Visit live site ↗</a>}
          <a href="#contact" onClick={close} className="mt-10 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105">Start a similar project →</a>
        </div>
      </div>
    </div>
  ),
};

export default function Projects() {
  return <ProjectGallery theme={theme} uid="v1" />;
}
