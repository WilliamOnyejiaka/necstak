"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/v1/services",
    ms: 38,
    res: {
      data: [
        { id: "mobile", name: "Mobile Apps", platforms: ["ios", "android"] },
        { id: "web", name: "Websites & Web Apps", framework: "next.js" },
        { id: "api", name: "APIs & Integrations", styles: ["rest", "graphql"] },
        { id: "db", name: "Database Management", engines: ["postgres", "mongo"] },
      ],
    },
  },
  {
    method: "GET",
    path: "/v1/team/availability",
    ms: 21,
    res: { accepting_projects: true, next_kickoff: "2027-01-12", engineers: 40, timezone_overlap: ["WAT", "GMT", "EST"] },
  },
  {
    method: "POST",
    path: "/v1/quote",
    body: '{ "type": "mobile_app", "mvp": true }',
    ms: 84,
    res: { estimate: { weeks: 8, team: ["pm", "designer", "2x mobile", "backend"] }, includes: ["ios", "android", "admin_dashboard", "api"], next_step: "book_a_call" },
  },
];

function colorize(json: string) {
  return json.split("\n").map((line, i) => {
    const parts = line.split(/("(?:[^"\\]|\\.)*"(?:\s*:)?|\btrue\b|\bfalse\b|\b\d+\b)/g);
    return (
      <div key={i}>
        {parts.map((p, k) =>
          /^".*":$/.test(p.replace(/\s/g, "")) ? <span key={k} className="text-[#8f9bff]">{p}</span>
          : /^"/.test(p) ? <span key={k} className="text-emerald-300">{p}</span>
          : /^(true|false|\d+)$/.test(p) ? <span key={k} className="text-amber-300">{p}</span>
          : <span key={k}>{p}</span>,
        )}
      </div>
    );
  });
}

/** Interactive fake API console: pick an endpoint, hit Send, watch the response stream in. */
export default function Playground() {
  const [sel, setSel] = useState(0);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [shown, setShown] = useState("");
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const ep = ENDPOINTS[sel];

  const send = () => {
    clearInterval(timer.current);
    setShown("");
    setState("loading");
    const full = JSON.stringify(ep.res, null, 2);
    setTimeout(() => {
      setState("done");
      let n = 0;
      timer.current = setInterval(() => {
        n += 6;
        setShown(full.slice(0, n));
        if (n >= full.length) clearInterval(timer.current);
      }, 16);
    }, 500 + ep.ms * 3);
  };

  useEffect(() => () => clearInterval(timer.current), []);

  return (
    <section id="playground" data-theme="lilac" className="border-y border-[var(--rule)] px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto mb-14 grid max-w-7xl grid-cols-12 gap-6">
        <p className="label col-span-12 md:col-span-3">API‑first engineering</p>
        <div className="col-span-12 md:col-span-9">
          <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">
            Interfaces developers <span className="text-[var(--blue)]">enjoy integrating.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-[var(--muted)]">Every product we build is API‑first: typed, versioned and documented. Try a live sample below.</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-[24px] border border-[var(--rule)] shadow-[0_40px_80px_-50px_rgba(0,0,0,0.45)] md:grid-cols-12"
      >
        <aside className="border-b border-[var(--rule)] bg-[var(--surface)] md:col-span-4 md:border-b-0 md:border-r">
          <p className="mono border-b border-[var(--rule)] px-5 py-3.5 text-xs text-[var(--muted)]">Endpoints</p>
          {ENDPOINTS.map((e, i) => (
            <button
              key={e.path}
              onClick={() => { setSel(i); setState("idle"); setShown(""); }}
              className={`mono flex w-full items-center gap-3 border-b border-[var(--rule)] px-5 py-4 text-left text-sm transition-colors ${sel === i ? "bg-[var(--blue-soft)] text-[var(--ink)] shadow-[inset_3px_0_0_var(--blue)]" : "text-[var(--muted)] hover:bg-[var(--blue-soft)]/50"}`}
            >
              <span className={`w-12 text-xs font-bold ${e.method === "POST" ? "text-amber-500" : "text-emerald-600"}`}>{e.method}</span>
              {e.path}
            </button>
          ))}
        </aside>
        <div className="flex min-h-[420px] flex-col bg-[#0f0f11] text-white md:col-span-8">
          <div className="mono flex items-center gap-3 border-b border-white/15 p-3 text-sm">
            <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold">{ep.method}</span>
            <span className="flex-1 truncate opacity-80">https://api.necstak.com{ep.path}</span>
            <button
              onClick={send}
              className="group relative overflow-hidden rounded-lg bg-[var(--blue)] px-5 py-2 text-xs font-semibold"
            >
              <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0" />
              <span className="relative group-hover:text-black">{state === "loading" ? "Sending…" : "Send ⏎"}</span>
            </button>
          </div>
          {ep.body && <div className="mono border-b border-white/15 px-4 py-2 text-xs opacity-60">body: {ep.body}</div>}
          <div className="mono relative flex-1 overflow-auto p-5 text-[13px] leading-relaxed">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}>
                  {"// press Send to make a request"}
                </motion.p>
              )}
              {state === "loading" && (
                <motion.div key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} className="h-2 w-2 rounded-full bg-[var(--blue)]" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }} />
                  ))}
                </motion.div>
              )}
              {state === "done" && (
                <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-pre">
                  <p className="mb-3 text-emerald-400">
                    {ep.method === "POST" ? "201 Created" : "200 OK"} · {ep.ms}ms · application/json
                  </p>
                  {colorize(shown)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
