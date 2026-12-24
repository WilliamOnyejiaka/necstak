import Link from "next/link";
import Ready from "@/components/Ready";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Ready />
      <p className="label">Error 404</p>
      <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">This page doesn’t exist.</h1>
      <p className="mt-5 max-w-md text-lg text-[var(--muted)]">The link may be broken or the page may have moved.</p>
      <Link href="/" className="mt-10 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--blue)] hover:text-white">
        Back to homepage
      </Link>
    </main>
  );
}
