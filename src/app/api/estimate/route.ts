import { NextResponse } from "next/server";
import { isHoneypotTripped, validateEstimate, type EstimatePayload } from "@/lib/estimate";
import { isMailConfigured, sendEstimate } from "@/lib/mail";
import { allowSubmission, clientKey } from "@/lib/rate-limit";

const MAX_BODY = 20_000;

export async function POST(request: Request) {
  if (!isMailConfigured()) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  const text = await request.text();
  if (text.length > MAX_BODY) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  if (!allowSubmission(clientKey(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: EstimatePayload;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
    }
    body = parsed as EstimatePayload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (isHoneypotTripped(body)) {
    return NextResponse.json({ ok: true });
  }

  const result = validateEstimate(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "validation", fields: result.fields }, { status: 400 });
  }

  const sent = await sendEstimate(result.value);
  if (!sent) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
