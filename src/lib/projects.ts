import type { Palette } from "./data";

export type Category = "Mobile" | "Web" | "API" | "Data";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: Category;
  /** "Live" or "In development" */
  status: string;
  /** public link, if the project is live */
  url?: string;
  summary: string;
  /** what the product does (shown as scope) */
  did: string[];
  /** short feature highlights (shown as tags) */
  stack: string[];
  metric: { value: string; label: string };
  // per-theme visual hints
  palette: Palette;
  shape: "orb" | "ring" | "grid" | "blob" | "arch";
  color: string;
  gradient: string;
  emoji: string;
};

export const PROJECT_LIST: Project[] = [
  {
    slug: "alex-imports", title: "Alex Imports", client: "Alex Imports", category: "Web", status: "Live",
    url: "https://aleximports-home.vercel.app",
    summary: "A multivendor marketplace website connecting African vendors with buyers worldwide — shop, sell and grow from one platform.",
    did: ["Marketplace landing & store entry", "Vendor network showcase", "Mission, values & leadership pages", "Responsive across devices"],
    stack: ["Multivendor", "E‑commerce", "Website"], metric: { value: "Global", label: "trade for African vendors" },
    palette: { bg: "#1d1f12", a: "#c3dc2b", b: "#5f6b1a", c: "#f3f2ec" }, shape: "arch", color: "#a6c21b", gradient: "linear-gradient(135deg,#c3dc2b,#5f6b1a)", emoji: "",
  },
  {
    slug: "bookirides-web", title: "BookiRides", client: "BookiRides", category: "Web", status: "Live",
    url: "https://bookirides.com",
    summary: "Marketing website and waitlist for BookiRides — ride‑hailing, package delivery and intercity bus seats in Aba and across Nigeria.",
    did: ["Ride, delivery & bus booking widget", "Waitlist sign‑up", "How‑it‑works & app setup guide", "Customer testimonials"],
    stack: ["Mobility", "Waitlist", "Website"], metric: { value: "3‑in‑1", label: "rides, deliveries & bus seats" },
    palette: { bg: "#0b0b0c", a: "#f5dc1f", b: "#3a3a3a", c: "#ffffff" }, shape: "ring", color: "#0b0b0c", gradient: "linear-gradient(135deg,#f5dc1f,#1a1a1a)", emoji: "",
  },
  {
    slug: "tutor-me", title: "Tutor Me", client: "Tutor Me", category: "Web", status: "Live",
    url: "https://tutor-me-nine.vercel.app",
    summary: "An AI learning platform: upload PDFs and instantly get summaries, flashcards and quizzes, or chat with your study material.",
    did: ["PDF upload & AI processing", "Chat with your documents", "Auto‑generated summaries, flashcards & quizzes", "Progress tracking"],
    stack: ["AI", "EdTech", "Web app"], metric: { value: "AI", label: "summaries, quizzes & flashcards" },
    palette: { bg: "#10140a", a: "#b9f35c", b: "#3f5a1c", c: "#ffffff" }, shape: "grid", color: "#7cc22a", gradient: "linear-gradient(135deg,#b9f35c,#2f3b1a)", emoji: "",
  },
  {
    slug: "bookirides-app", title: "BookiRides App", client: "BookiRides", category: "Mobile", status: "In development",
    summary: "The BookiRides rider app for Android and iOS — book a ride, send a package or reserve a bus seat, with live tracking. Store launch coming soon.",
    did: ["Ride‑hailing with live driver tracking", "Package delivery", "Intercity bus seat reservation", "Cashless payments"],
    stack: ["Android", "iOS", "Mobility"], metric: { value: "Soon", label: "on Play Store & App Store" },
    palette: { bg: "#1a1600", a: "#f5dc1f", b: "#0b0b0c", c: "#fff8c2" }, shape: "orb", color: "#f5dc1f", gradient: "linear-gradient(135deg,#f5dc1f,#ff9f1c)", emoji: "",
  },
];

const ORDER: Category[] = ["Mobile", "Web", "API", "Data"];
/** Only the categories that actually have projects get a filter tab. */
export const CATEGORIES: ("All" | Category)[] = ["All", ...ORDER.filter((c) => PROJECT_LIST.some((p) => p.category === c))];
