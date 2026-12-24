"use client";
import { motion } from "framer-motion";

const g = "bg-[linear-gradient(135deg,#36d6ff,#7b5cff,#ff5ec4)]";

export function MobileScreen() {
  return (
    <div className="flex h-full items-center justify-center gap-6 p-8">
      {[0, 1].map((k) => (
        <motion.div key={k} initial={{ y: 40, opacity: 0 }} animate={{ y: k ? 30 : -10, opacity: 1 }} transition={{ delay: k * 0.1, type: "spring" }}
          className="h-[88%] w-[34%] rounded-[2rem] border border-white/15 bg-[#0b0d1d] p-3">
          <div className={`h-24 rounded-2xl ${g} p-3`}>
            <p className="text-[10px] text-white/80">Portfolio</p>
            <p className="syne text-xl font-bold">$128.4k</p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div key={i} className="aspect-square rounded-xl bg-white/10" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.12 }} />
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {[80, 60, 70].map((w, i) => <div key={i} className="h-2 rounded bg-white/10" style={{ width: `${w}%` }} />)}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function WebScreen() {
  return (
    <div className="flex h-full flex-col p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-white/20" /><span className="h-3 w-3 rounded-full bg-white/20" /><span className="h-3 w-3 rounded-full bg-white/20" />
        <span className="ml-3 flex-1 rounded-full bg-white/5 px-3 py-1 text-[10px] text-white/50">app.orbit.io/analytics</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {["Revenue", "Users", "Latency"].map((l, i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="text-[10px] text-white/50">{l}</p>
            <p className="syne text-lg font-bold">{["$842k", "48.2k", "84ms"][i]}</p>
          </motion.div>
        ))}
        <div className="col-span-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <svg viewBox="0 0 400 120" className="h-full w-full">
            <defs><linearGradient id="wl" x1="0" x2="1"><stop stopColor="#36d6ff" /><stop offset=".5" stopColor="#7b5cff" /><stop offset="1" stopColor="#ff5ec4" /></linearGradient></defs>
            <motion.path d="M0 100 C 50 90, 80 40, 130 55 S 210 105, 260 60 S 340 15, 400 25" fill="none" stroke="url(#wl)" strokeWidth="4" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: "easeInOut" }} />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function ApiScreen() {
  const lines = [
    ["#ff5ec4", "query"], ["#e9ebff", " Project($id: ID!) {"],
    ["#36d6ff", "  project"], ["#e9ebff", "(id: $id) {"],
    ["#7dffb2", "    name"], ["", ""], ["#7dffb2", "    status"], ["", ""],
    ["#7dffb2", "    deployments"], ["#e9ebff", " { region latency }"],
    ["#e9ebff", "  }"], ["", ""], ["#e9ebff", "}"], ["", ""],
  ];
  const rows: [string, string][][] = [];
  for (let i = 0; i < lines.length; i += 2) rows.push([lines[i] as [string, string], lines[i + 1] as [string, string]]);
  return (
    <div className="grid h-full grid-cols-2 gap-4 p-6 font-mono text-[12px]">
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
        {rows.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
            {r.map(([c, t], k) => <span key={k} style={{ color: c }}>{t}</span>)}
          </motion.div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-white/80">
        <p className="mb-2 text-[#7dffb2]">● 200 · 31ms</p>
        <motion.pre initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="whitespace-pre-wrap">{`{
  "name": "Aurora",
  "status": "live",
  "deployments": [
    { "region": "eu-west", "latency": 28 },
    { "region": "af-south", "latency": 41 }
  ]
}`}</motion.pre>
      </div>
    </div>
  );
}

export function DataScreen() {
  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <div className="grid flex-1 grid-cols-12 items-end gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
        {[30, 55, 40, 70, 50, 85, 65, 95, 75, 60, 90, 100].map((h, i) => (
          <motion.div key={i} className={`rounded-t-md ${g}`} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.04, type: "spring", stiffness: 120, damping: 14 }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 text-[11px]">
        {[["Rows", "1.2B"], ["Replicas", "3 healthy"], ["Backup", "4 min ago"]].map(([a, b]) => (
          <div key={a} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-white/50">{a}</p>
            <p className="syne text-base font-bold">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
