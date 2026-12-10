import { NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

const MAX_MESSAGE = 1500;

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20)
    .regex(/^[+\d\s()-]+$/, "Phone number contains invalid characters."),
  email: z
    .string()
    .trim()
    .max(120)
    .optional()
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Enter a valid email address."
    ),
  location: z
    .string()
    .trim()
    .min(2, "Please enter the area, city or PIN code.")
    .max(120),
  service: z.string().trim().min(2, "Please select a service.").max(120),
  message: z.string().trim().max(MAX_MESSAGE).optional().default(""),
  // Honeypot: real users never fill this hidden field.
  company: z.string().max(0).optional(),
});

/**
 * Basic in-memory rate limit. Enough to blunt accidental double-submits;
 * use a shared store if you deploy multiple instances.
 */
const recent = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function isRateLimited(key: string) {
  const now = Date.now();
  const attempts = (recent.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );
  if (attempts.length >= MAX_PER_WINDOW) return true;
  attempts.push(now);
  recent.set(key, attempts);
  return false;
}

export async function POST(req: Request) {
  const clientKey =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Only count genuine, valid submissions toward the rate limit.
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please wait a moment before sending another enquiry.",
      },
      { status: 429 },
    );
  }

  const record = {
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    ...parsed.data,
  };

  // 1. Persist to disk when the host filesystem is writable (local / VPS).
  let stored = false;
  let storedPath: string | null = null;
  try {
    const dataDir = path.join(process.cwd(), ".data");
    await fs.mkdir(dataDir, { recursive: true });
    storedPath = path.join(dataDir, "enquiries.jsonl");
    await fs.appendFile(storedPath, `${JSON.stringify(record)}\n`, "utf-8");
    stored = true;
  } catch (error) {
    console.warn("Could not persist enquiry locally:", error);
  }

  // 2. Forward to a configured webhook (Slack, CRM, email relay, etc.).
  let forwarded = false;
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      forwarded = response.ok;
      if (!response.ok) {
        console.error("Enquiry webhook failed with status", response.status);
      }
    } catch (error) {
      console.error("Enquiry webhook request failed:", error);
    }
  }

  // Never claim success unless the enquiry was actually saved or delivered.
  if (!stored && !forwarded) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your enquiry right now. Please call or send it on WhatsApp so it is not missed.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      enquiryId: record.id,
      storage: stored ? "saved" : "forwarded",
      message: "Enquiry received.",
    },
    { status: 201 },
  );
}
