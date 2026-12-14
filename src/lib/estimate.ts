import { publishedServices, resolveServiceId } from "@/content/catalog";
import type { Locale } from "@/content/site";
import { isLocale } from "@/content/site";

export const preferences = ["call", "sms", "email"] as const;
export const propertyTypes = ["residential", "commercial"] as const;

export type Preference = (typeof preferences)[number];
export type PropertyType = (typeof propertyTypes)[number];

export type EstimatePayload = {
  name: string;
  email: string;
  phone: string;
  preference: string;
  city: string;
  propertyType: string;
  service: string;
  message: string;
  locale: string;
  website: string;
};

export type EstimateValue = {
  name: string;
  email: string;
  phone: string;
  preference: Preference;
  city: string;
  propertyType: PropertyType;
  service: string;
  message: string;
  locale: Locale;
};

export type FieldKey =
  | "name"
  | "email"
  | "phone"
  | "preference"
  | "city"
  | "propertyType"
  | "service"
  | "message"
  | "contact";

export type FieldCode = "required" | "invalid" | "short" | "long";

export type FieldErrors = Partial<Record<FieldKey, FieldCode>>;

const LIMITS = {
  name: 80,
  email: 120,
  phone: 30,
  city: 80,
  message: 2000,
};

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max + 20);
}

export function emptyEstimate(locale: Locale, service = ""): EstimatePayload {
  return {
    name: "",
    email: "",
    phone: "",
    preference: "",
    city: "",
    propertyType: "",
    service,
    message: "",
    locale,
    website: "",
  };
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function digitCount(value: string) {
  return value.replace(/\D/g, "").length;
}

export function validateEstimate(
  input: EstimatePayload,
): { ok: true; value: EstimateValue } | { ok: false; fields: FieldErrors } {
  const fields: FieldErrors = {};
  const name = clean(input.name, LIMITS.name);
  const email = clean(input.email, LIMITS.email);
  const phone = clean(input.phone, LIMITS.phone);
  const city = clean(input.city, LIMITS.city);
  const message = clean(input.message, LIMITS.message);
  const preference = input.preference;
  const propertyType = input.propertyType;
  const service = resolveServiceId(input.service) ?? "";
  const locale = isLocale(input.locale) ? input.locale : null;

  if (name.length < 2) fields.name = "short";
  else if (name.length > LIMITS.name) fields.name = "long";
  else if (!/\p{L}/u.test(name)) fields.name = "invalid";

  if (!preferences.includes(preference as Preference)) fields.preference = "required";
  if (!propertyTypes.includes(propertyType as PropertyType)) fields.propertyType = "required";
  if (!service || !publishedServices.some((item) => item.id === service)) fields.service = "required";
  if (!locale) fields.contact = "invalid";

  if (city.length < 2) fields.city = "short";
  else if (city.length > LIMITS.city) fields.city = "long";

  if (message.length < 10) fields.message = "short";
  else if (message.length > LIMITS.message) fields.message = "long";

  if (email && !isEmail(email)) fields.email = "invalid";
  else if (email.length > LIMITS.email) fields.email = "long";

  if (phone && (digitCount(phone) < 10 || digitCount(phone) > 15)) fields.phone = "invalid";

  if (!email && !phone) fields.contact = "required";
  if (preference === "email" && !email) fields.email = "required";
  if ((preference === "call" || preference === "sms") && !phone) fields.phone = "required";

  if (Object.keys(fields).length > 0) return { ok: false, fields };

  return {
    ok: true,
    value: {
      name,
      email,
      phone,
      preference: preference as Preference,
      city,
      propertyType: propertyType as PropertyType,
      service,
      message,
      locale: locale as Locale,
    },
  };
}

export function isHoneypotTripped(input: EstimatePayload) {
  return typeof input.website === "string" && input.website.trim().length > 0;
}
