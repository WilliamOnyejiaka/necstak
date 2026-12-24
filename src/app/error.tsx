"use client";
import { useEffect } from "react";
import Ready from "@/components/Ready";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Ready />
      <p className="label">Something went wrong</p>
      <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">We hit an unexpected error.</h1>
      <p className="mt-5 max-w-md text-lg text-[var(--muted)]">Please try again. If it keeps happening, email us and we’ll look into it.</p>
      <button onClick={reset} className="mt-10 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--blue)] hover:text-white">
        Try again
      </button>
    </main>
  );
}
