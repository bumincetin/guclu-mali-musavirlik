/**
 * Lead delivery.
 *
 * Provider order:
 *   1. Resend (RESEND_API_KEY) – HTTP API, no SDK needed.
 *   2. Generic webhook (LEAD_WEBHOOK_URL) – e.g. Make/Zapier/n8n/own endpoint.
 *   3. Development fallback – logs to the server console and succeeds.
 *
 * In production with NO provider configured, delivery fails loudly (the
 * visitor gets a friendly error + phone/e-mail fallback), never silently.
 */
import { siteConfig } from "@/content/site";
import type { LeadInput } from "./validate";

export interface DeliveryMeta {
  receivedAt: string;
  ip?: string;
  userAgent?: string;
  page?: string;
}

export type DeliveryResult = { ok: true; provider: string } | { ok: false; reason: string };

const env = {
  resendKey: process.env.RESEND_API_KEY,
  from: process.env.LEAD_FROM_EMAIL,
  to: process.env.LEAD_TO_EMAIL ?? siteConfig.contact.emailPrimary,
  webhook: process.env.LEAD_WEBHOOK_URL,
  webhookSecret: process.env.LEAD_WEBHOOK_SECRET,
};

export function isDeliveryConfigured() {
  return Boolean((env.resendKey && env.from) || env.webhook);
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

function topicLabel(value: string) {
  // Lazy import avoids a content→lib→content cycle at module load.
  const map: Record<string, string> = {
    muhasebe: "Muhasebe ve Defter Tutma",
    vergi: "Vergi ve Beyannameler",
    "personel-sgk": "Personel ve SGK",
    "sirket-kurulus": "Şirket Kuruluş ve Kapanış",
    "resmi-kurum": "Resmî Kurum İşlemleri",
    danismanlik: "Mali ve Mevzuat Danışmanlığı",
    diger: "Diğer / emin değilim",
  };
  return map[value] ?? value;
}

export function renderLeadText(lead: LeadInput, meta: DeliveryMeta) {
  const lines = [
    `Yeni ön görüşme talebi – ${siteConfig.name}`,
    "",
    `Ad Soyad        : ${lead.name}`,
    `Telefon         : ${lead.phone || "-"}`,
    `E-posta         : ${lead.email || "-"}`,
    `İşletme         : ${lead.business || "-"}`,
    `Konu            : ${topicLabel(lead.topic)}`,
    `Tercih edilen   : ${lead.preferredContact === "eposta" ? "E-posta" : lead.preferredContact === "telefon" ? "Telefon" : "-"}`,
    "",
    "Açıklama:",
    lead.message,
    "",
    "—",
    `Alındı: ${meta.receivedAt}`,
    meta.page ? `Sayfa: ${meta.page}` : "",
  ].filter((l) => l !== undefined);
  return lines.join("\n");
}

export function renderLeadHtml(lead: LeadInput, meta: DeliveryMeta) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#5f6862;white-space:nowrap">${k}</td><td style="padding:6px 0">${esc(v || "-")}</td></tr>`;
  return `<!doctype html><html lang="tr"><body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#171f1b;line-height:1.5">
  <h2 style="font-weight:600;margin:0 0 12px">Yeni ön görüşme talebi</h2>
  <table style="border-collapse:collapse;font-size:15px">
    ${row("Ad Soyad", lead.name)}
    ${row("Telefon", lead.phone)}
    ${row("E-posta", lead.email)}
    ${row("İşletme", lead.business)}
    ${row("Konu", topicLabel(lead.topic))}
    ${row("Tercih", lead.preferredContact === "eposta" ? "E-posta" : lead.preferredContact === "telefon" ? "Telefon" : "-")}
  </table>
  <h3 style="font-weight:600;margin:18px 0 6px">Açıklama</h3>
  <p style="white-space:pre-wrap;border-left:2px solid #a8873a;padding-left:12px;margin:0">${esc(lead.message)}</p>
  <p style="color:#8b928d;font-size:12px;margin-top:24px">Alındı: ${esc(meta.receivedAt)}${meta.page ? ` · Sayfa: ${esc(meta.page)}` : ""}</p>
</body></html>`;
}

async function sendViaResend(lead: LeadInput, meta: DeliveryMeta): Promise<DeliveryResult> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.from,
      to: env.to.split(",").map((s) => s.trim()),
      reply_to: lead.email || undefined,
      subject: `Ön görüşme talebi: ${topicLabel(lead.topic)} – ${lead.name}`,
      text: renderLeadText(lead, meta),
      html: renderLeadHtml(lead, meta),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("[lead] Resend error", res.status, body.slice(0, 300));
    return { ok: false, reason: `resend_${res.status}` };
  }
  return { ok: true, provider: "resend" };
}

async function sendViaWebhook(lead: LeadInput, meta: DeliveryMeta): Promise<DeliveryResult> {
  const res = await fetch(env.webhook as string, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(env.webhookSecret ? { "X-Lead-Secret": env.webhookSecret } : {}),
    },
    body: JSON.stringify({ lead: { ...lead, topicLabel: topicLabel(lead.topic) }, meta }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    console.error("[lead] webhook error", res.status);
    return { ok: false, reason: `webhook_${res.status}` };
  }
  return { ok: true, provider: "webhook" };
}

export async function deliverLead(lead: LeadInput, meta: DeliveryMeta): Promise<DeliveryResult> {
  try {
    if (env.resendKey && env.from) return await sendViaResend(lead, meta);
    if (env.webhook) return await sendViaWebhook(lead, meta);
  } catch (err) {
    console.error("[lead] delivery threw", err instanceof Error ? err.message : err);
    return { ok: false, reason: "provider_exception" };
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("\n[lead] No provider configured – development fallback:\n" + renderLeadText(lead, meta) + "\n");
    return { ok: true, provider: "console" };
  }

  console.error("[lead] No delivery provider configured in production. Set RESEND_API_KEY + LEAD_FROM_EMAIL or LEAD_WEBHOOK_URL.");
  return { ok: false, reason: "not_configured" };
}
