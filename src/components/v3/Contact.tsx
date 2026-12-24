"use client";
import { useActionState, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { sendEnquiry } from "@/app/actions/contact";

const NEEDS = ["Mobile app", "Website", "Web platform", "API", "Database", "Not sure yet"];

export default function Contact() {
  const btn = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const [need, setNeed] = useState<string[]>(["Mobile app"]);
  const [state, formAction, pending] = useActionState(sendEnquiry, null);
  const sent = state?.ok === true;

  return (
    <section id="contact" data-bg="#ff5b2e" data-fg="#141213" className="px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="eyebrow [&::before]:bg-[var(--ink3)]">06 — Contact</p>
          <h2 className="mt-8 text-6xl font-semibold leading-[0.9] tracking-[-0.045em] md:text-[7vw]">
            Let’s build what’s next.
          </h2>
          <p className="mt-8 max-w-md text-lg text-black/70">Tell us about your product. A senior engineer will reply within one business day with next steps.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="dm text-xs uppercase text-black/55">Email</p>
              <a href="mailto:ibekweprecious64561@gmail.com" className="mt-1 block text-xl font-medium underline decoration-1 underline-offset-4">ibekweprecious64561@gmail.com</a>
            </div>
            <div>
              <p className="dm text-xs uppercase text-black/55">Studios</p>
              <p className="mt-1 text-xl font-medium">Lagos · London · Remote</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="rounded-[32px] bg-[var(--cream)] p-8 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
                  <p className="text-4xl font-semibold tracking-tight">Thank you.</p>
                  <p className="mt-3 text-black/60">Your message is in our inbox. We usually reply within one business day.</p>
                </motion.div>
              ) : (
                <motion.div key="f" exit={{ opacity: 0 }}>
                <form action={formAction} className="space-y-7">
                  <input type="hidden" name="source" value="v3" />
                  {need.map((n) => <input key={n} type="hidden" name="services" value={n} />)}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                  <div className="grid gap-6 sm:grid-cols-2">
                    {["Name", "Work email"].map((l) => (
                      <label key={l} className="block">
                        <span className="dm text-xs uppercase text-black/50">{l}</span>
                        <input name={l === "Work email" ? "email" : "name"} required type={l === "Work email" ? "email" : "text"} className="mt-2 w-full border-b border-black/20 bg-transparent py-2.5 text-lg outline-none transition-colors focus:border-[var(--orange)]" />
                      </label>
                    ))}
                  </div>
                  <div>
                    <span className="dm text-xs uppercase text-black/50">What do you need?</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {NEEDS.map((n) => {
                        const on = need.includes(n);
                        return (
                          <button type="button" key={n} onClick={() => setNeed((v) => (on ? v.filter((x) => x !== n) : [...v, n]))}
                            className={`rounded-full border px-4 py-2 text-sm transition-colors ${on ? "border-[var(--ink3)] bg-[var(--ink3)] text-[var(--cream)]" : "border-black/15 hover:border-black/40"}`}>
                            {n}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <label className="block">
                    <span className="dm text-xs uppercase text-black/50">Project details</span>
                    <textarea name="details" maxLength={5000} rows={3} className="mt-2 w-full resize-none border-b border-black/20 bg-transparent py-2.5 text-lg outline-none focus:border-[var(--orange)]" />
                  </label>
                  <div
                    className="-m-4 p-4"
                    onPointerMove={(e) => {
                      const b = btn.current!.getBoundingClientRect();
                      x.set((e.clientX - (b.left + b.width / 2)) * 0.15);
                      y.set((e.clientY - (b.top + b.height / 2)) * 0.3);
                    }}
                    onPointerLeave={() => { x.set(0); y.set(0); }}
                  >
                    <motion.button ref={btn} disabled={pending} style={{ x, y }} className="group flex w-full disabled:cursor-wait disabled:opacity-70 items-center justify-between rounded-full bg-[var(--ink3)] py-2.5 pl-7 pr-2.5 text-[var(--cream)]">
                      <span className="font-medium">{pending ? "Sending…" : "Send enquiry"}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--orange)] text-lg transition-transform duration-300 group-hover:rotate-45">↗</span>
                    </motion.button>
                  </div>
                  {state?.ok === false && (
                    <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
                  )}
                </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-bg="#141213" data-fg="#f5f2ec" className="px-4 pb-8 pt-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="flex items-center gap-2 text-2xl font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-[var(--orange)]" />necstak</p>
            <p className="mt-4 max-w-sm text-white/55">A software engineering studio building mobile apps, web platforms, APIs and data infrastructure.</p>
          </div>
          {[
            ["Services", ["Mobile apps", "Web development", "APIs", "Database management", "Cloud & DevOps"]],
            ["Company", ["About", "Careers", "Insights", "Contact"]],
            ["Social", ["LinkedIn", "GitHub", "X", "Dribbble"]],
          ].map(([h, ls]) => (
            <div key={h as string} className="md:col-span-2">
              <p className="dm mb-4 text-xs uppercase text-white/40">{h}</p>
              <ul className="space-y-2.5 text-sm">
                {(ls as string[]).map((l) => <li key={l}><a href="#top" className="text-white/75 transition-colors hover:text-white">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="overflow-hidden pt-10">
          <motion.p
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="text-center text-[21vw] font-semibold leading-[0.8] tracking-[-0.06em]"
          >
            necstak<span className="text-[var(--orange)]">.</span>
          </motion.p>
        </div>
        <p className="dm mt-8 flex justify-between text-[11px] uppercase text-white/40">
          <span>© 2026 Necstak Technologies Ltd.</span>
          <span>Privacy · Terms</span>
        </p>
      </div>
    </footer>
  );
}
