import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  generateText,
  isStepCount,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai"
import { SAMAHIR_MODEL, buildSamahirInstructions, samahirTools } from "@/lib/samahir"
import { buildFallbackReply } from "@/lib/samahir-fallback"

export const maxDuration = 60

const rateWindow = new Map<string, number[]>()
const RATE_LIMIT = 40
const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_MESSAGES = 24
const MAX_TEXT_CHARS = 6000

let gatewayState: { ok: boolean; checkedAt: number } | null = null
const GATEWAY_OK_TTL = 10 * 60 * 1000
const GATEWAY_BLOCKED_TTL = 3 * 60 * 1000

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (rateWindow.get(ip) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) return true
  recent.push(now)
  rateWindow.set(ip, recent)
  if (rateWindow.size > 5000) rateWindow.clear()
  return false
}

function extractText(message: UIMessage) {
  return (message.parts ?? [])
    .filter((part): part is { type: "text"; text: string } => part.type === "text" && "text" in part)
    .map((part) => part.text)
    .join(" ")
}

async function gatewayReady() {
  const now = Date.now()
  if (gatewayState) {
    const ttl = gatewayState.ok ? GATEWAY_OK_TTL : GATEWAY_BLOCKED_TTL
    if (now - gatewayState.checkedAt < ttl) return gatewayState.ok
  }
  try {
    await generateText({ model: SAMAHIR_MODEL, prompt: "Reply with OK.", maxOutputTokens: 4 })
    gatewayState = { ok: true, checkedAt: now }
  } catch (error) {
    const status =
      typeof error === "object" && error !== null && "statusCode" in error
        ? (error as { statusCode?: number }).statusCode
        : undefined
    console.warn(
      `[samahir] AI Gateway unavailable (status ${status ?? "unknown"}) — answering from the Kohistan Traders catalogue instead.`,
    )
    gatewayState = { ok: false, checkedAt: now }
  }
  return gatewayState.ok
}

function catalogueReply(messages: { role: string; text: string }[]) {
  const text = buildFallbackReply(messages)
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      writer.write({ type: "start", messageId: generateId() })
      const id = generateId()
      writer.write({ type: "text-start", id })
      const chunks = text.match(/[\s\S]{1,24}(?=\s|$)/g) ?? [text]
      for (const delta of chunks) {
        writer.write({ type: "text-delta", id, delta })
        await new Promise((resolve) => setTimeout(resolve, 9))
      }
      writer.write({ type: "text-end", id })
    },
  })
  return createUIMessageStreamResponse({ stream })
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      messages?: UIMessage[]
      locale?: string
      page?: string
      pageName?: string
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous"
    if (rateLimited(ip)) {
      return Response.json({ error: "Too many messages. Please try again in a little while." }, { status: 429 })
    }

    const all = Array.isArray(body.messages) ? body.messages : []
    const messages = all
      .filter((message) => message.role === "user" || message.role === "assistant")
      .slice(-MAX_MESSAGES)

    if (messages.length === 0) {
      return Response.json({ error: "No message provided." }, { status: 400 })
    }

    const lastText = extractText(messages[messages.length - 1])
    if (!lastText.trim()) {
      return Response.json({ error: "Message is empty." }, { status: 400 })
    }
    if (lastText.length > MAX_TEXT_CHARS) {
      return Response.json({ error: "Message is too long." }, { status: 413 })
    }

    const plain = messages.map((message) => ({ role: message.role, text: extractText(message) }))

    if (!(await gatewayReady())) {
      return catalogueReply(plain)
    }

    const result = streamText({
      model: SAMAHIR_MODEL,
      instructions: buildSamahirInstructions({
        locale: body.locale,
        page: typeof body.page === "string" ? body.page.slice(0, 120) : "/",
        pageName: typeof body.pageName === "string" ? body.pageName.slice(0, 80) : undefined,
      }),
      messages: await convertToModelMessages(messages),
      tools: samahirTools,
      stopWhen: isStepCount(5),
      onError: ({ error }) => {
        console.error("[samahir] model error", error)
      },
    })

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    })
  } catch (error) {
    console.error("[samahir] failed to generate a reply", error)
    return Response.json({ error: "Samahir is unavailable right now." }, { status: 500 })
  }
}
