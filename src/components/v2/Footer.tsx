"use client";
import { motion } from "framer-motion";

import { SITE } from "@/lib/site";

const COLS: [string, [string, string][]][] = [
  ["Services", [["Mobile apps", "#services"], ["Web platforms", "#services"], ["APIs & integrations", "#playground"], ["Database management", "#services"], ["Cloud & DevOps", "#services"]]],
  ["Explore", [["How we work", "#process"], ["Recent work", "#work"], ["All projects", "#projects"], ["Contact", "#contact"]]],
];

export default function Footer() {
  return (
    <footer data-theme="dark" className="px-5 pt-20 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="flex items-center gap-2.5 text-xl font-semibold"><span className="h-4 w-4 rounded-[4px] bg-[var(--blue)]" />Necstak</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">Software engineering for mobile, web, APIs and data. Based in Nigeria, working with clients everywhere.</p>
            <a href="#contact" className="mt-6 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-[var(--blue)] hover:text-white">Start a project →</a>
          </div>
          {COLS.map(([h, ls]) => (
            <nav key={h} aria-label={h} className="md:col-span-3">
              <p className="mb-4 text-sm text-white/40">{h}</p>
              <ul className="space-y-2.5 text-sm">
                {ls.map(([l, href]) => <li key={l}><a href={href} className="text-white/75 transition-colors hover:text-white">{l}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="overflow-hidden">
          <motion.p initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="pt-8 text-center text-[19vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.06]">
            Necstak
          </motion.p>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/40">
          <span>© 2026 Necstak Technologies</span>
          <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          <span>Mobile · Web · APIs · Data</span>
        </div>
      </div>
    </footer>
  );
}
