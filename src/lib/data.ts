export type Palette = { bg: string; a: string; b: string; c: string };

export const PROJECTS: {
  title: string;
  client: string;
  year: string;
  tags: string[];
  palette: Palette;
  shape: "orb" | "ring" | "grid" | "blob" | "arch";
}[] = [
  { title: "Aurora", client: "Aurora Pay — Fintech App", year: "2026", tags: ["iOS", "Android", "API"], palette: { bg: "#0d2b22", a: "#d4ff3f", b: "#1f7a5a", c: "#e9ffe0" }, shape: "orb" },
  { title: "Monolith", client: "Monolith — PropTech Platform", year: "2026", tags: ["Web App", "PostgreSQL"], palette: { bg: "#1a1816", a: "#ff5a36", b: "#5a524a", c: "#f2e6d8" }, shape: "arch" },
  { title: "Kinfolk", client: "Kinfolk — Audio Streaming", year: "2025", tags: ["React Native", "Cloud"], palette: { bg: "#1b0f2e", a: "#ff7ad9", b: "#7b4dff", c: "#ffe1f6" }, shape: "ring" },
  { title: "Orbit", client: "Orbit — Logistics SaaS", year: "2025", tags: ["Next.js", "GraphQL"], palette: { bg: "#06142e", a: "#3fa0ff", b: "#0f3d8a", c: "#d8ecff" }, shape: "grid" },
  { title: "Saltwater", client: "Saltwater — Health Data", year: "2024", tags: ["Data", "HIPAA", "API"], palette: { bg: "#0b2a2e", a: "#f5d38a", b: "#1d6b70", c: "#fff4dc" }, shape: "blob" },
];

export const SERVICES = [
  { name: "Mobile Apps", desc: "Native and cross‑platform iOS & Android apps that feel fast, look sharp and ship to the stores without drama.", items: ["iOS / Swift", "Android / Kotlin", "React Native", "Flutter"] },
  { name: "Web Development", desc: "High‑performance websites, web apps and dashboards built on modern stacks, optimised for speed, SEO and scale.", items: ["Next.js", "React", "TypeScript", "Headless CMS"] },
  { name: "APIs & Backend", desc: "Secure, documented and versioned APIs that power your products and connect them to everything else.", items: ["REST", "GraphQL", "Node.js", "Go / Python"] },
  { name: "Database Management", desc: "Schema design, migrations, performance tuning, backups and monitoring — your data, fast and safe.", items: ["PostgreSQL", "MongoDB", "Redis", "Replication"] },
  { name: "Cloud & DevOps", desc: "Infrastructure as code, CI/CD pipelines and observability so you can deploy on Friday and still sleep.", items: ["AWS / GCP", "Docker", "Kubernetes", "CI / CD"] },
  { name: "UI / UX Design", desc: "Product design grounded in research — interfaces people understand instantly and enjoy using.", items: ["Research", "Prototyping", "Design Systems", "Usability"] },
];

export const STACK = [
  "TypeScript", "Next.js", "React Native", "Swift", "Kotlin", "Flutter", "Node.js", "Go",
  "Python", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Kubernetes",
];

export const AWARDS = [
  { org: "Awwwards", title: "Site of the Day", count: "×6" },
  { org: "Google Play", title: "Editors’ Choice", count: "×2" },
  { org: "App Store", title: "App of the Day", count: "×3" },
  { org: "Clutch", title: "Top Developers", count: "2026" },
  { org: "Webby Awards", title: "Honoree", count: "×4" },
];
