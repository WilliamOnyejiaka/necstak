"use client";
import { motion } from "framer-motion";
import Phone from "./Phone";

export function PhonesVisual() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="w-[38%] -rotate-6 translate-x-6 opacity-90"><Phone animate={false} /></div>
      <div className="w-[38%] rotate-6 -translate-x-6"><Phone /></div>
    </div>
  );
}

export function BrowserVisual() {
  return (
    <div className="flex h-full items-center">
      <div className="theme-light w-full overflow-hidden rounded-2xl border border-black/10 bg-white text-[var(--ink)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
          <span className="mono ml-2 flex-1 rounded-md bg-[#f4f4f2] px-2 py-0.5 text-[10px] text-black/50">https://orbit.app/dashboard</span>
        </div>
        <div className="grid grid-cols-4 gap-3 p-4">
          <div className="col-span-1 space-y-2">
            {[70, 50, 60, 40, 55].map((w, i) => (
              <motion.div key={i} className="h-2 rounded bg-[var(--ink)]/15" style={{ width: `${w}%` }}
                animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.1 }} />
            ))}
          </div>
          <div className="col-span-3 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {["$84k", "1,204", "98%"].map((v) => (
                <div key={v} className="rounded border border-[var(--ink)]/15 p-2">
                  <div className="h-1.5 w-1/2 rounded bg-[var(--ink)]/15" />
                  <div className="mt-1 text-sm font-bold">{v}</div>
                </div>
              ))}
            </div>
            <svg viewBox="0 0 300 90" className="w-full">
              <motion.path
                d="M0 70 C 40 60, 60 20, 100 35 S 160 80, 200 40 S 260 10, 300 20"
                fill="none" stroke="#2b3dff" strokeWidth="3"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CodeVisual() {
  const lines: [string, string][] = [
    ["k", "GET /v1/orders?status=paid"],
    ["c", "200 OK · 42ms"],
    ["p", "{"],
    ["p", '  "data": ['],
    ["p", '    { "id": "ord_9f2", "total": 4200 },'],
    ["p", '    { "id": "ord_9f3", "total": 1850 }'],
    ["p", "  ],"],
    ["p", '  "next": "cur_7Hk2"'],
    ["p", "}"],
  ];
  return (
    <div className="mono flex h-full items-center">
      <div className="w-full rounded-2xl border border-white/10 bg-[#141416] p-5 text-[12px] leading-relaxed text-white/85 md:text-sm">
        {lines.map(([t, l], i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
            className={t === "k" ? "text-[#8f9bff]" : t === "c" ? "mb-2 text-emerald-400" : ""}>
            {l}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function TableVisual() {
  const rows = [
    ["usr_01", "ada@orbit.io", "active", "12ms"],
    ["usr_02", "lin@kinfolk.fm", "active", "9ms"],
    ["usr_03", "sam@aurora.app", "pending", "14ms"],
    ["usr_04", "joe@monolith.co", "active", "8ms"],
    ["usr_05", "ivy@salt.health", "active", "11ms"],
  ];
  return (
    <div className="mono flex h-full items-center">
      <div className="theme-light w-full overflow-hidden rounded-2xl border border-black/10 bg-white text-[11px] text-[var(--ink)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)] md:text-xs">
        <div className="grid grid-cols-4 border-b border-black/10 bg-[#f4f4f2] px-3 py-2.5 text-black/50">
          <span>id</span><span className="col-span-2">email</span><span className="text-right">query</span>
        </div>
        {rows.map((r, i) => (
          <motion.div key={r[0]} className="grid grid-cols-4 border-b border-[var(--ink)]/10 px-3 py-2.5"
            animate={{ backgroundColor: ["rgba(43,61,255,0)", "rgba(43,61,255,0.18)", "rgba(43,61,255,0)"] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5, repeatDelay: 0.5 }}>
            <span>{r[0]}</span><span className="col-span-2 truncate">{r[1]}</span><span className="text-right">{r[3]}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function NodesVisual() {
  const nodes = [
    { x: 50, y: 15, l: "CDN" },
    { x: 20, y: 50, l: "eu‑west" },
    { x: 50, y: 50, l: "us‑east" },
    { x: 80, y: 50, l: "af‑south" },
    { x: 50, y: 85, l: "DB" },
  ];
  const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]];
  return (
    <div className="relative h-full min-h-[260px]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {edges.map(([a, b], i) => (
          <motion.line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
            stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 1.5" vectorEffect="non-scaling-stroke"
            animate={{ strokeDashoffset: [0, -7] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <motion.div key={n.l} className="theme-light mono absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-[11px] text-[var(--ink)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 18 }}>
          <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-[v2-pulse_1.2s_infinite] rounded-full bg-emerald-500" />
          {n.l}
        </motion.div>
      ))}
    </div>
  );
}
