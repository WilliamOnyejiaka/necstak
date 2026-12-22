"use client";
// Tiny pub/sub so sections can wait for the preloader to finish.
let done = false;
const subs = new Set<() => void>();

export function markLoaded() {
  done = true;
  subs.forEach((f) => f());
  subs.clear();
}

export function onLoaded(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  subs.add(cb);
  return () => subs.delete(cb);
}
