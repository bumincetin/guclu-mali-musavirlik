"use server";

import { headers } from "next/headers";
import { validateLead, type LeadFieldErrors, type LeadInput } from "./validate";
import { deliverLead } from "./email";
import { isRateLimited } from "./rate-limit";

export interface LeadFormState {
  status: "idle" | "success" | "error";
  /** Human-readable, safe to show */
  message?: string;
  errors?: LeadFieldErrors;
  /** Echo of submitted values so the form can re-render them on error */
  values?: Partial<LeadInput>;
  /** Non-PII code for analytics */
  code?: string;
}

const MIN_FILL_TIME_MS = 3000;

export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  // 1. Honeypot – bots fill hidden fields; humans never see it.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    // Pretend success so the bot learns nothing.
    return { status: "success", code: "honeypot" };
  }

  // 2. Timing – a real person needs a few seconds to fill 4 fields.
  const startedAt = Number(formData.get("startedAt"));
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return {
      status: "error",
      code: "too_fast",
      message: "Form çok hızlı gönderildi. Lütfen bilgileri kontrol edip tekrar deneyin.",
      values: echo(formData),
    };
  }

  // 3. Validation
  const v = validateLead(formData);
  if (!v.ok) {
    return {
      status: "error",
      code: "validation",
      message: "Bazı alanları kontrol etmeniz gerekiyor.",
      errors: v.errors,
      values: v.data,
    };
  }

  // 4. Rate limit per IP (best-effort)
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      code: "rate_limited",
      message:
        "Kısa süre içinde çok sayıda talep gönderildi. Lütfen biraz sonra tekrar deneyin ya da bizi telefonla arayın.",
      values: v.data,
    };
  }

  // 5. Deliver
  const result = await deliverLead(v.data, {
    receivedAt: new Date().toISOString(),
    ip: ip === "unknown" ? undefined : ip,
    userAgent: h.get("user-agent")?.slice(0, 200) ?? undefined,
    page: typeof formData.get("page") === "string" ? String(formData.get("page")).slice(0, 200) : undefined,
  });

  if (!result.ok) {
    return {
      status: "error",
      code: result.reason,
      message:
        "Talebiniz şu anda iletilemedi. Lütfen birkaç dakika sonra tekrar deneyin ya da bize telefonla veya e-posta ile ulaşın.",
      values: v.data,
    };
  }

  return { status: "success", code: result.provider };
}

function echo(fd: FormData): Partial<LeadInput> {
  const s = (k: string) => (typeof fd.get(k) === "string" ? String(fd.get(k)) : "");
  return {
    name: s("name"),
    phone: s("phone"),
    email: s("email"),
    business: s("business"),
    topic: s("topic"),
    message: s("message"),
  };
}
