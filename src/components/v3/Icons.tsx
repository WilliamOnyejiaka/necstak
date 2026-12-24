const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconPhone = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>
);
export const IconBrowser = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="2.5" y="4" width="19" height="16" rx="2.5" /><path d="M2.5 8.5h19M6 6.3h.01M8.5 6.3h.01" /></svg>
);
export const IconApi = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M8 5 3 12l5 7M16 5l5 7-5 7M13.5 4l-3 16" /></svg>
);
export const IconDb = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" /></svg>
);
export const IconCloud = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.75 3.75 0 0 1-.5 7.5H7Z" /></svg>
);
export const IconPen = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="m14.5 4.5 5 5L9 20H4v-5L14.5 4.5ZM12.5 6.5l5 5" /></svg>
);
export const IconArrow = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
