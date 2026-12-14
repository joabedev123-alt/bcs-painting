import { getService } from "@/content/catalog";
import { site } from "@/content/site";
import type { EstimateValue } from "@/lib/estimate";

export function isMailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
}

function textOf(value: EstimateValue) {
  const service = getService(value.service);
  const lines = [
    "New estimate request from the BCS website.",
    "",
    `Name: ${value.name}`,
    `Email: ${value.email || "—"}`,
    `Phone: ${value.phone || "—"}`,
    `Preferred contact: ${value.preference}`,
    `City / ZIP: ${value.city}`,
    `Property: ${value.propertyType}`,
    `Service: ${service?.nav.en ?? value.service}`,
    `Form language: ${value.locale}`,
    "",
    "Project description:",
    value.message,
  ];
  return lines.join("\n");
}

export async function sendEstimate(value: EstimateValue) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return false;

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: value.email || undefined,
      subject: `Estimate request — ${value.name}`,
      text: textOf(value),
    }),
  });

  if (!response.ok) {
    console.error("Estimate email was not accepted", response.status);
    return false;
  }

  return true;
}
