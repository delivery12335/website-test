import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { analyticsEvents } from "@/db/schema";

const allowedEvents = new Set([
  "page_view",
  "cta_click",
  "pricing_click",
  "demo_start",
  "demo_complete",
  "lead_success",
]);

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const event = clean(body.event, 40);
    if (!allowedEvents.has(event)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    await getDb().insert(analyticsEvents).values({
      event,
      path: clean(body.path, 180) || "/",
      label: clean(body.label, 100) || null,
      sessionId: clean(body.sessionId, 64) || null,
      referrer: clean(body.referrer, 300) || null,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
