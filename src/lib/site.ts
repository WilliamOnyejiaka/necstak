/** Single source of truth for SEO and contact details. */
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const SITE = {
  name: "Necstak",
  legalName: "Necstak Technologies",
  url: (fromEnv ?? "http://localhost:3000").replace(/\/$/, ""),
  title: "Necstak — Mobile App, Website & API Development in Nigeria",
  description:
    "Necstak is a Nigerian software agency that designs and builds mobile apps, websites, APIs and databases for growing businesses. See our work and start your project today.",
  email: "ibekweprecious64561@gmail.com",
  country: "NG",
  keywords: [
    "software agency Nigeria",
    "mobile app development Nigeria",
    "website design Nigeria",
    "web development company",
    "API development",
    "database management",
    "React Native developers",
    "Next.js agency",
    "UI/UX design",
    "Necstak",
  ],
  services: ["Mobile app development", "Website & web platform development", "API development & integrations", "Database management", "Cloud & DevOps"],
} as const;
