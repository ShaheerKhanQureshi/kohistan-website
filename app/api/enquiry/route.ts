import { NextResponse } from "next/server"
import { z } from "zod"
import { db } from "@/lib/db"
import { enquiries } from "@/lib/db/schema"
import { CONTACT, whatsappUrl } from "@/lib/site"

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : null))

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
const dateOk = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value)

const enquirySchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    phone: z
      .string()
      .trim()
      .min(7)
      .max(20)
      .regex(/^[0-9+\-()\s]+$/),
    email: z
      .string()
      .trim()
      .max(120)
      .optional()
      .transform((v) => (v ? v : ""))
      .refine((v) => v === "" || emailOk(v)),
    destination: optionalText(120),
    travelDate: optionalText(10).refine((v) => v === null || dateOk(v)),
    returnDate: optionalText(10).refine((v) => v === null || dateOk(v)),
    passengers: z.coerce.number().int().min(1).max(50).optional(),
    vehicle: optionalText(80),
    driver: z.boolean().optional(),
    budget: optionalText(40),
    message: optionalText(1000),
    locale: z.enum(["en", "ur"]).optional(),
    sourcePage: optionalText(160),
    company: z.string().max(200).optional(),
  })
  .refine(
    (data) => !data.travelDate || !data.returnDate || data.returnDate >= data.travelDate,
    { path: ["returnDate"] },
  )

const rateWindow = new Map<string, number[]>()
const RATE_LIMIT = 8
const RATE_WINDOW_MS = 10 * 60 * 1000

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (rateWindow.get(ip) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) return true
  recent.push(now)
  rateWindow.set(ip, recent)
  if (rateWindow.size > 5000) rateWindow.clear()
  return false
}

function reference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  const rand = Math.floor(100 + Math.random() * 900)
  return `KT-${stamp}${rand}`
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous"
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 })
  }

  let payload: unknown
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 })
  }

  const parsed = enquirySchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_input", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }
  const data = parsed.data

  // Honeypot field: silently accept bots without storing anything.
  if (data.company) {
    return NextResponse.json({ reference: reference(), whatsappUrl: whatsappUrl("Hello Kohistan Traders") }, { status: 201 })
  }

  const ref = reference()
  const driverLabel = data.driver === true ? "With driver" : data.driver === false ? "Self-drive" : null

  try {
    await db.insert(enquiries).values({
      reference: ref,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      destination: data.destination,
      travelDate: data.travelDate,
      returnDate: data.returnDate,
      passengers: data.passengers ?? null,
      vehicle: data.vehicle,
      driver: data.driver ?? null,
      budget: data.budget,
      message: data.message,
      locale: data.locale ?? "en",
      sourcePage: data.sourcePage,
      status: "new",
    })
  } catch (error) {
    console.error("[enquiry] could not store enquiry", error)
    return NextResponse.json({ error: "storage_unavailable" }, { status: 503 })
  }

  const summary = [
    `Hello Kohistan Traders, I've just sent a booking enquiry (Ref ${ref}).`,
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.destination ? `Destination: ${data.destination}` : null,
    data.travelDate ? `Travel date: ${data.travelDate}` : null,
    data.returnDate ? `Return date: ${data.returnDate}` : null,
    data.passengers ? `Passengers: ${data.passengers}` : null,
    data.vehicle ? `Vehicle: ${data.vehicle}` : null,
    driverLabel ? `Driver: ${driverLabel}` : null,
    data.budget ? `Budget: PKR ${data.budget}` : null,
    data.message ? `Notes: ${data.message}` : null,
    "",
    `Please confirm rates and availability. You can reply here or email ${CONTACT.email}.`,
  ]
    .filter(Boolean)
    .join("\n")

  return NextResponse.json({ reference: ref, whatsappUrl: whatsappUrl(summary) }, { status: 201 })
}
