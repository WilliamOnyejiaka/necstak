"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { CATEGORIES, PROJECT_LIST, type Project } from "@/lib/projects";
import { useLenis } from "../SmoothScroll";

export type GalleryTheme = {
  /** wrapper <section> props */
  id?: string;
  sectionClass: string;
  sectionData?: Record<string, string>;
  header: ReactNode;
  /** filter tab classes */
  tabs: string;
  tab: (active: boolean) => string;
  /** optional sliding indicator behind the active tab */
  tabPill?: string;
  grid: string;
  /** span classes per index for asymmetric layouts */
  span?: (i: number) => string;
  card: (p: Project) => ReactNode;
  overlay: string;
  modal: string;
  modalContent: (p: Project, close: () => void) => ReactNode;
};

/**
 * Filterable projects grid shared by all four site versions.
 * Each version passes a theme that controls every visual detail; this component owns
 * filtering, layout animation and the shared-element case-study modal.
 */
export default function ProjectGallery({ theme, uid }: { theme: GalleryTheme; uid: string }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  // Portal the modal to the version's root (keeps its CSS variables) so no section stacking context can sit above it.
  useEffect(() => {
    setPortal(sectionRef.current?.closest<HTMLElement>(".v2, .v3, .v4") ?? document.body);
  }, []);
  const list = filter === "All" ? PROJECT_LIST : PROJECT_LIST.filter((p) => p.category === filter);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open, lenis]);

  const close = () => setOpen(null);

  return (
    <section ref={sectionRef} id={theme.id ?? "projects"} className={theme.sectionClass} {...theme.sectionData}>
      {theme.header}
      <LayoutGroup id={uid}>
        <div className={theme.tabs} role="tablist">
          {CATEGORIES.map((c) => {
            const count = c === "All" ? PROJECT_LIST.length : PROJECT_LIST.filter((p) => p.category === c).length;
            return (
              <button key={c} role="tab" aria-selected={filter === c} onClick={() => setFilter(c)} className={`relative ${theme.tab(filter === c)}`}>
                {theme.tabPill && filter === c && (
                  <motion.span layoutId={`${uid}-pill`} className={`absolute inset-0 ${theme.tabPill}`} transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">
                  {c} <sup className="opacity-60">{count}</sup>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className={theme.grid}>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.04 }}
                className={theme.span?.(i) ?? ""}
              >
                <motion.button layoutId={`${uid}-${p.slug}`} onClick={() => setOpen(p)} className="block h-full w-full text-left" aria-label={`Open ${p.title} case study`}>
                  {theme.card(p)}
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {portal && createPortal(
        <AnimatePresence>
          {open && (
            <>
              <motion.div className={`fixed inset-0 z-[96] ${theme.overlay}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
              <div className="pointer-events-none fixed inset-0 z-[97] flex items-center justify-center p-3 md:p-8">
                <motion.div
                  layoutId={`${uid}-${open.slug}`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${open.title} case study`}
                  data-lenis-prevent
                  className={`pointer-events-auto max-h-full w-full max-w-5xl overflow-y-auto ${theme.modal}`}
                  transition={{ type: "spring", stiffness: 260, damping: 30 }}
                >
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    {theme.modalContent(open, close)}
                  </motion.div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>,
        portal,
        )}
      </LayoutGroup>
    </section>
  );
}
