# Necstak website

Marketing site for Necstak, a Nigerian software agency (mobile apps, websites, APIs, databases).
Built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, GSAP and Lenis.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, e.g. `https://necstak.com`. Used for canonical links, sitemap and social cards. On Vercel it falls back to the production domain automatically. |
| `SMTP_HOST`, `SMTP_PORT` | Mail server (defaults: `smtp.gmail.com`, `465`). |
| `SMTP_USER`, `SMTP_PASS` | Sending account. For Gmail use an App Password (https://myaccount.google.com/apppasswords). |
| `CONTACT_TO` | Inbox that receives contact-form enquiries. |

## Deploy (Vercel)

1. Import the repository in Vercel.
2. Add the environment variables above in **Project → Settings → Environment Variables**.
3. Deploy, then submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Content

- Projects: `src/lib/projects.ts` (feeds "Recent work", "All projects", stats and SEO data).
- Site name, description, keywords, contact email: `src/lib/site.ts`.
- Project screenshots: `public/work/`.
- Earlier design directions are kept in `src/app/_archive/` and are not served.
