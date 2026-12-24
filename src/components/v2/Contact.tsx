"use client";
import { useActionState, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { sendEnquiry } from "@/app/actions/contact";

const TYPES = ["Mobile app", "Web platform", "API", "Database", "Cloud & DevOps", "Other"];
const BUDGETS = ["Under $1,000", "$1,000–3,000", "$3,000–7,000", "$7,000+"];

export default function Contact() {
  const [types, setTypes] = useState<string[]>(["Mobile app"]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [state, formAction, pending] = useActionState(sendEnquiry, null);
  const sent = state?.ok === true;
  const chip = (on: boolean) =>
    `rounded-lg border px-3.5 py-2 text-sm transition-colors ${on ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]" : "border-[var(--rule)] bg-[var(--surface)] hover:border-[var(--muted)]"}`;

  return (
    <section id="contact" data-theme="light" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label mb-6">Contact</p>
          <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">
            Let’s talk about <span className="text-[var(--blue)]">your product.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-[var(--muted)]">Share a few details and a senior engineer will reply within one business day — usually with a proposed approach and a rough estimate.</p>
          <ul className="mt-10 space-y-4">
            {[
              ["Free 30‑minute discovery call", "Understand your goals, constraints and timeline."],
              ["Proposal within 5 days", "Scope, team, milestones and fixed or T&M pricing."],
              ["NDA on request", "Your idea stays yours, from the first message."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--blue-soft)] text-xs text-[var(--blue)]">✓</span>
                <span><b className="block font-semibold">{t}</b><span className="text-sm text-[var(--muted)]">{d}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t border-[var(--rule)] pt-6 text-sm">
            <p className="text-[var(--muted)]">Prefer email?</p>
            <a href="mailto:ibekweprecious64561@gmail.com" className="text-xl font-medium hover:text-[var(--blue)]">ibekweprecious64561@gmail.com</a>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="panel p-7 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-20 text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--blue)] text-xl text-white">✓</motion.span>
                  <p className="mt-6 text-3xl font-semibold tracking-tight">Thanks — we’ll be in touch.</p>
                  <p className="mt-2 text-[var(--muted)]">Your message is in our inbox. We usually reply within one business day.</p>
                </motion.div>
              ) : (
                <motion.div key="f" exit={{ opacity: 0 }}>
                <form action={formAction} className="space-y-7">
                  <input type="hidden" name="source" value="v2" />
                  <input type="hidden" name="budget" value={budget} />
                  {types.map((t) => <input key={t} type="hidden" name="services" value={t} />)}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    {[["Full name", "text", "name"], ["Work email", "email", "email"], ["Company", "text", "company"], ["Role", "text", "role"]].map(([l, t, n]) => (
                      <label key={l} className="block">
                        <span className="text-sm font-medium">{l}</span>
                        <input name={n} required={n === "name" || n === "email"} type={t} className="mt-2 w-full rounded-xl border border-[var(--rule)] bg-[var(--paper)] px-4 py-3 outline-none transition-[border,box-shadow] focus:border-[var(--blue)] focus:shadow-[0_0_0_4px_var(--blue-soft)]" />
                      </label>
                    ))}
                  </div>
                  <div>
                    <span className="text-sm font-medium">What do you need?</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {TYPES.map((t) => {
                        const on = types.includes(t);
                        return <button type="button" key={t} onClick={() => setTypes((v) => (on ? v.filter((x) => x !== t) : [...v, t]))} className={chip(on)}>{t}</button>;
                      })}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Budget</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {BUDGETS.map((b) => <button type="button" key={b} onClick={() => setBudget(b)} className={chip(budget === b)}>{b}</button>)}
                    </div>
                  </div>
                  <label className="block">
                    <span className="text-sm font-medium">Project details</span>
                    <textarea name="details" rows={4} maxLength={5000} placeholder="What are you building, and what does success look like?" className="mt-2 w-full resize-none rounded-xl border border-[var(--rule)] bg-[var(--paper)] px-4 py-3 outline-none transition-[border,box-shadow] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:shadow-[0_0_0_4px_var(--blue-soft)]" />
                  </label>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[var(--muted)]">We’ll only use your details to respond to this enquiry.</p>
                    <button disabled={pending} className="group inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[var(--ink)] disabled:cursor-wait disabled:opacity-70">
                      {pending ? "Sending…" : <>Send enquiry <span className="transition-transform group-hover:translate-x-0.5">→</span></>}
                    </button>
                  </div>
                  {state?.ok === false && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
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
