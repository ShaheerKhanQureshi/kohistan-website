"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUp, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import type { MessageKey } from "@/lib/i18n/messages"
import { SAMAHIR_EVENT, openEnquiry } from "@/lib/ui-events"
import { TOURS } from "@/lib/tours"
import { whatsappUrl } from "@/lib/site"

const transport = new DefaultChatTransport({ api: "/api/samahir" })

function usePageName() {
  const pathname = usePathname()
  const { t } = useI18n()
  if (pathname.startsWith("/fleet")) return t("nav.fleet")
  if (pathname.startsWith("/services")) return t("nav.services")
  if (pathname.startsWith("/tours")) return t("nav.tours")
  if (pathname.startsWith("/about")) return t("nav.about")
  if (pathname.startsWith("/contact")) return t("nav.contact")
  return t("nav.home")
}

function suggestionKeys(pathname: string): MessageKey[] {
  if (pathname.startsWith("/fleet"))
    return ["samahir.fleet.s1", "samahir.fleet.s2", "samahir.fleet.s3", "samahir.fleet.s4"]
  if (pathname.startsWith("/tours"))
    return ["samahir.tours.s1", "samahir.tours.s2", "samahir.tours.s3", "samahir.s6"]
  if (pathname.startsWith("/contact")) return ["samahir.contact.s1", "samahir.contact.s2", "samahir.contact.s3"]
  if (pathname.startsWith("/services")) return ["samahir.s3", "samahir.s1", "samahir.s5", "samahir.contact.s2"]
  return ["samahir.s2", "samahir.s1", "samahir.s5", "samahir.s3", "samahir.s6"]
}

function MessageText({ text }: { text: string }) {
  const inline = (line: string, keyBase: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={`${keyBase}-${i}`} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={`${keyBase}-${i}`}>{part}</span>
      ),
    )

  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {text.split("\n").map((line, index) => {
        const key = `line-${index}`
        if (!line.trim()) return <span key={key} className="block h-1.5" aria-hidden="true" />
        const heading = line.match(/^#{1,4}\s+(.*)/)
        if (heading)
          return (
            <p key={key} className="font-semibold text-foreground">
              {inline(heading[1], key)}
            </p>
          )
        const bullet = line.match(/^\s*[-*•]\s+(.*)/)
        if (bullet)
          return (
            <p key={key} className="flex gap-2">
              <span aria-hidden="true" className="text-primary">
                •
              </span>
              <span>{inline(bullet[1], key)}</span>
            </p>
          )
        return (
          <p key={key} className="whitespace-pre-wrap">
            {inline(line, key)}
          </p>
        )
      })}
    </div>
  )
}

function AssistantAvatar({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-display font-bold text-primary ${
        small ? "size-7 text-[11px]" : "size-8 text-xs"
      }`}
    >
      S
    </span>
  )
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1" aria-label="Assistant is typing">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-1.5 rounded-full bg-primary"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: dot * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
  )
}

function ChatPanel({
  initialPrompt,
  onPromptConsumed,
  onClose,
  onNewChat,
}: {
  initialPrompt: string | null
  onPromptConsumed: () => void
  onClose: () => void
  onNewChat: () => void
}) {
  const { t, locale } = useI18n()
  const pathname = usePathname()
  const pageName = usePageName()
  const { messages, sendMessage, status, error, regenerate } = useChat({ transport })
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const busy = status === "submitted" || status === "streaming"

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || busy) return
      sendMessage({ text: trimmed }, { body: { locale, page: pathname, pageName } })
    },
    [busy, locale, pathname, pageName, sendMessage],
  )

  useEffect(() => {
    if (initialPrompt && !busy) {
      const prompt = initialPrompt
      onPromptConsumed()
      send(prompt)
    }
  }, [initialPrompt, busy, onPromptConsumed, send])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, status, error])

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 220)
    return () => window.clearTimeout(timer)
  }, [])

  function submit(event?: React.FormEvent) {
    event?.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    send(text)
    setInput("")
    if (inputRef.current) inputRef.current.style.height = "auto"
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      const native = event.nativeEvent as KeyboardEvent
      if (native.isComposing || native.keyCode === 229) return
      event.preventDefault()
      submit()
    }
  }

  const lastMessage = messages[messages.length - 1]
  const lastAssistantText = lastMessage?.role === "assistant"
    ? lastMessage.parts
        .filter((part) => part.type === "text")
        .map((part) => ("text" in part ? part.text : ""))
        .join("")
        .trim()
    : ""

  const suggestions = useMemo(() => suggestionKeys(pathname).map((key) => ({ key, label: t(key) })), [pathname, t])

  const conversationText = useMemo(
    () =>
      messages
        .filter((message) => message.role === "user")
        .map((message) =>
          message.parts.map((part) => (part.type === "text" && "text" in part ? part.text : "")).join(" "),
        )
        .join(" ")
        .toLowerCase(),
    [messages],
  )
  const mentionedTour = TOURS.find((tour) => conversationText.includes(tour.name.toLowerCase()))

  return (
    <motion.section
      id="samahir-panel"
      aria-label={t("samahir.name")}
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.97 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-24 left-3 right-3 z-50 flex h-[min(640px,calc(100dvh-7.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl sm:left-auto sm:right-5 sm:w-[400px]"
    >
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
            S
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card bg-primary" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 id="samahir-title" className="truncate font-display text-sm font-semibold tracking-[0.14em]">
              {t("samahir.name")}
            </h2>
            <p className="truncate text-xs text-muted-foreground">{t("samahir.role")}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 ? (
            <button
              type="button"
              onClick={onNewChat}
              aria-label={t("samahir.newChat")}
              title={t("samahir.newChat")}
              className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <RotateCcw className="size-4" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("samahir.close")}
            className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex gap-2.5">
            <AssistantAvatar small />
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-background/60 px-3.5 py-2.5">
              <MessageText text={t("samahir.welcome")} />
            </div>
          </div>
        ) : null}

        {messages.map((message) => {
          const text = message.parts
            .filter((part) => part.type === "text")
            .map((part) => ("text" in part ? part.text : ""))
            .join("")
          if (!text.trim()) return null
          if (message.role === "user") {
            return (
              <div key={message.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-sm leading-relaxed text-primary-foreground">
                  <span className="whitespace-pre-wrap">{text}</span>
                </div>
              </div>
            )
          }
          return (
            <div key={message.id} className="flex gap-2.5">
              <AssistantAvatar small />
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-background/60 px-3.5 py-2.5">
                <MessageText text={text} />
              </div>
            </div>
          )
        })}

        {status === "submitted" || (status === "streaming" && !lastAssistantText) ? (
          <div className="flex items-center gap-2.5">
            <AssistantAvatar small />
            <div className="rounded-2xl rounded-tl-sm border border-border bg-background/60 px-3.5 py-2">
              <TypingDots />
              <span className="sr-only">{t("samahir.typing")}</span>
            </div>
          </div>
        ) : null}

        {error ? (
          <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
            <p>{t("samahir.error")}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => regenerate()}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {t("samahir.retry")}
              </button>
              <a
                href={whatsappUrl(t("common.whatsappPrefill"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline"
              >
                <MessageCircle className="size-3.5" />
                {t("samahir.whatsapp")}
              </a>
            </div>
          </div>
        ) : null}

        {messages.length === 0 ? (
          <div>
            <p className="label mb-2 mt-2">{t("samahir.suggestionsLabel")}</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.key}
                  type="button"
                  disabled={busy}
                  onClick={() => send(suggestion.label)}
                  className="rounded-full border border-border bg-background/50 px-3 py-1.5 text-left text-xs text-foreground/85 transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border px-3 py-2.5">
        <button
          type="button"
          onClick={() => openEnquiry(mentionedTour ? { destination: mentionedTour.name } : undefined)}
          className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t("samahir.enquiryCta")}
        </button>
        <a
          href={whatsappUrl(
            mentionedTour
              ? `${t("common.whatsappPrefill")} (${mentionedTour.name})`
              : t("common.whatsappPrefill"),
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground/85 transition-colors hover:border-primary hover:text-primary"
        >
          <MessageCircle className="size-3.5" />
          {t("samahir.whatsapp")}
        </a>
      </div>

      <form onSubmit={submit} className="px-3 pb-2 pt-1">
        <div className="flex items-end gap-2 rounded-2xl border border-border bg-background/70 p-2 focus-within:border-primary">
          <label htmlFor="samahir-input" className="sr-only">
            {t("samahir.inputPlaceholder")}
          </label>
          <textarea
            id="samahir-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(event) => {
              setInput(event.target.value)
              event.currentTarget.style.height = "auto"
              event.currentTarget.style.height = `${Math.min(event.currentTarget.scrollHeight, 112)}px`
            }}
            onKeyDown={handleKeyDown}
            placeholder={t("samahir.inputPlaceholder")}
            maxLength={2000}
            className="max-h-28 min-h-[2.25rem] flex-1 resize-none bg-transparent px-2 py-2 text-sm leading-6 text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label={t("samahir.send")}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </form>
      <p className="px-4 pb-3 text-[10px] leading-relaxed text-muted-foreground/80">{t("samahir.disclaimer")}</p>
    </motion.section>
  )
}

export default function SamahirWidget() {
  const { t } = useI18n()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [prompt, setPrompt] = useState<string | null>(null)
  const [teaser, setTeaser] = useState(false)
  const [sessionKey, setSessionKey] = useState(0)

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string | undefined>).detail
      setOpen(true)
      setTeaser(false)
      if (detail) setPrompt(detail)
    }
    window.addEventListener(SAMAHIR_EVENT, handler)
    return () => window.removeEventListener(SAMAHIR_EVENT, handler)
  }, [])

  useEffect(() => {
    if (open) {
      try {
        sessionStorage.setItem("kt-samahir-seen", "1")
      } catch {}
      return
    }
    if (pathname !== "/") return
    try {
      if (sessionStorage.getItem("kt-samahir-seen")) return
    } catch {
      return
    }
    const show = window.setTimeout(() => setTeaser(true), 6500)
    const hide = window.setTimeout(() => setTeaser(false), 20000)
    return () => {
      window.clearTimeout(show)
      window.clearTimeout(hide)
    }
  }, [open, pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const clearPrompt = useCallback(() => setPrompt(null), [])

  return (
    <>
      <AnimatePresence>
        {teaser && !open ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="fixed bottom-[9.5rem] right-5 z-40 w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl border border-border bg-card p-4 shadow-2xl"
          >
            <button
              type="button"
              aria-label={t("common.close")}
              onClick={() => setTeaser(false)}
              className="absolute right-2.5 top-2.5 flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Sparkles className="size-4" />
              </span>
              <div>
                <p className="pr-5 text-sm leading-relaxed text-foreground/90">{t("samahir.teaser")}</p>
                <button
                  type="button"
                  onClick={() => {
                    setTeaser(false)
                    setOpen(true)
                  }}
                  className="mt-3 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {t("samahir.launcher")}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <ChatPanel
            key={sessionKey}
            initialPrompt={prompt}
            onPromptConsumed={clearPrompt}
            onClose={() => setOpen(false)}
            onNewChat={() => {
              setPrompt(null)
              setSessionKey((key) => key + 1)
            }}
          />
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          setTeaser(false)
          setOpen((current) => !current)
        }}
        aria-expanded={open}
        aria-controls="samahir-panel"
        aria-label={open ? t("samahir.close") : t("samahir.launcher")}
        data-cursor={open ? undefined : t("common.askSamahir")}
        className="fixed bottom-6 right-5 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-display text-sm font-semibold text-primary-foreground shadow-[0_18px_45px_-12px_hsl(var(--primary))] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
      >
        {open ? <X className="size-5" /> : <Sparkles className="size-5" />}
        <span className="hidden sm:inline">{open ? t("common.close") : t("samahir.launcher")}</span>
      </button>
    </>
  )
}
