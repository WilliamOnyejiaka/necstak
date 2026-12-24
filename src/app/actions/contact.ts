"use server";
import nodemailer from "nodemailer";
import { headers } from "next/headers";

export type ContactState = { ok: true } | { ok: false; error: string } | null;

const clean = (v: FormDataEntryValue | null, max = 2000) => String(v ?? "").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Simple per-IP limiter: 5 enquiries per 10 minutes per server instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Sends a contact-form enquiry to CONTACT_TO over SMTP.
 * Configure in .env.local: SMTP_USER, SMTP_PASS (for Gmail, an App Password),
 * optional SMTP_HOST / SMTP_PORT, and CONTACT_TO.
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (clean(formData.get("website"))) return { ok: true };

  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200);
  const company = clean(formData.get("company"), 160);
  const role = clean(formData.get("role"), 120);
  const services = formData.getAll("services").map((s) => clean(s, 60)).filter(Boolean).slice(0, 10);
  const budget = clean(formData.get("budget"), 60);
  const details = clean(formData.get("details"), 5000);
  const source = clean(formData.get("source"), 20) || "website";

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip, Date.now())) return { ok: false, error: "Too many messages in a short time. Please wait a few minutes and try again." };

  if (!name) return { ok: false, error: "Please enter your name." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." };

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("[contact] SMTP_USER, SMTP_PASS or CONTACT_TO is not set — enquiry not sent.");
    return { ok: false, error: "Our contact form isn’t set up yet. Please email us directly." };
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["Role", role],
    ["Needs", services.join(", ")],
    ["Budget", budget],
  ].filter(([, v]) => v) as [string, string][];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${details || "—"}\n\nSent from the Necstak website (${source}).`;
  const html = `
    <div style="font-family:system-ui,sans-serif;color:#0b0b0c;max-width:560px">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6b6b72;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("")}
      </table>
      <h3 style="margin:20px 0 8px">Project details</h3>
      <p style="white-space:pre-wrap;margin:0">${esc(details || "—")}</p>
      <p style="margin-top:24px;color:#6b6b72;font-size:12px">Sent from the Necstak website (${esc(source)}). Reply to this email to answer ${esc(name)} directly.</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: { name: "Necstak website", address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name, address: email },
      subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`,
      text,
      html,
    });
    return { ok: true };
  } catch (err) {
    console.error("[contact] Failed to send enquiry:", err);
    return { ok: false, error: "Something went wrong sending your message. Please try again or email us directly." };
  }
}
