/**
 * Server-side validation for the consultation request form.
 * Deliberately dependency-free; the shape is small and stable.
 */
import { topicOptions } from "@/content/services";

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  business: string;
  topic: string;
  message: string;
  preferredContact: "telefon" | "eposta" | "";
}

export type LeadFieldErrors = Partial<Record<keyof LeadInput, string>>;

export interface ValidationResult {
  ok: boolean;
  data: LeadInput;
  errors: LeadFieldErrors;
}

const MAX = { name: 100, phone: 30, email: 254, business: 120, message: 2000 } as const;
const MIN_MESSAGE = 10;

const validTopics = new Set(topicOptions.map((t) => t.value));

function clean(v: FormDataEntryValue | null, max: number): string {
  if (typeof v !== "string") return "";
  return v.replace(/\s+/g, " ").trim().slice(0, max);
}

/** Accepts Turkish formats (0 312 229 01 98, 0532…, +90…) – digits only check. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  return digits;
}

function isValidPhone(raw: string) {
  const d = raw.replace(/\D/g, "");
  return d.length >= 10 && d.length <= 15;
}

function isValidEmail(v: string) {
  // Pragmatic RFC-5322-ish check; the real test is deliverability.
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

export function validateLead(fd: FormData): ValidationResult {
  const data: LeadInput = {
    name: clean(fd.get("name"), MAX.name),
    phone: clean(fd.get("phone"), MAX.phone),
    email: clean(fd.get("email"), MAX.email).toLowerCase(),
    business: clean(fd.get("business"), MAX.business),
    topic: clean(fd.get("topic"), 40),
    message: typeof fd.get("message") === "string" ? String(fd.get("message")).trim().slice(0, MAX.message) : "",
    preferredContact: (() => {
      const v = fd.get("preferredContact");
      return v === "telefon" || v === "eposta" ? v : "";
    })(),
  };

  const errors: LeadFieldErrors = {};

  if (data.name.length < 2) errors.name = "Lütfen adınızı ve soyadınızı yazın.";

  if (!data.phone && !data.email) {
    errors.phone = "Telefon veya e-posta adresinden en az birini bırakın.";
    errors.email = "Telefon veya e-posta adresinden en az birini bırakın.";
  } else {
    if (data.phone && !isValidPhone(data.phone)) errors.phone = "Telefon numarası geçerli görünmüyor.";
    if (data.email && !isValidEmail(data.email)) errors.email = "E-posta adresi geçerli görünmüyor.";
  }

  if (!data.topic || !validTopics.has(data.topic)) errors.topic = "Lütfen bir konu seçin.";

  if (data.message.length < MIN_MESSAGE) errors.message = "Birkaç cümleyle durumunuzu anlatır mısınız?";

  // Block obvious link spam without a CAPTCHA.
  const links = (data.message.match(/https?:\/\//gi) ?? []).length;
  if (links > 2) errors.message = "Mesajda bağlantı sayısı çok fazla.";

  return { ok: Object.keys(errors).length === 0, data, errors };
}
