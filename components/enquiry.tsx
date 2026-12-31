"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
// EnquiryForm is remounted per prefill through its key, so no reset effect is needed.
import { usePathname } from "next/navigation"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Check, Loader2, MessageCircle, X } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { TOURS } from "@/lib/tours"
import { VEHICLES } from "@/lib/fleet"
import { ENQUIRY_EVENT, openEnquiry, type EnquiryPrefill } from "@/lib/ui-events"
import { whatsappUrl } from "@/lib/site"

type EnquiryContextValue = { open: (prefill?: EnquiryPrefill) => void }
const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState<EnquiryPrefill | undefined>(undefined)

  useEffect(() => {
    const handler = (event: Event) => {
      setPrefill((event as CustomEvent<EnquiryPrefill | undefined>).detail)
      setOpen(true)
    }
    window.addEventListener(ENQUIRY_EVENT, handler)
    return () => window.removeEventListener(ENQUIRY_EVENT, handler)
  }, [])

  const value = useMemo<EnquiryContextValue>(() => ({ open: (p) => openEnquiry(p) }), [])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryDialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setPrefill(undefined)
        }}
        prefill={prefill}
      />
    </EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const context = useContext(EnquiryContext)
  if (!context) throw new Error("useEnquiry must be used inside EnquiryProvider")
  return context
}

type FormState = {
  name: string
  phone: string
  email: string
  destination: string
  vehicle: string
  travelDate: string
  returnDate: string
  passengers: string
  driver: "yes" | "no" | "any"
  budget: string
  message: string
  company: string
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  destination: "",
  vehicle: "",
  travelDate: "",
  returnDate: "",
  passengers: "",
  driver: "any",
  budget: "",
  message: "",
  company: "",
}

function prefillToForm(prefill?: EnquiryPrefill): FormState {
  if (!prefill) return EMPTY
  const vehicle = prefill.vehicle
    ? (VEHICLES.find((v) => v.slug === prefill.vehicle || v.name === prefill.vehicle)?.name ?? prefill.vehicle)
    : ""
  return {
    ...EMPTY,
    destination: prefill.destination ?? "",
    vehicle,
    passengers: prefill.passengers ? String(prefill.passengers) : "",
    driver: prefill.driver === true ? "yes" : prefill.driver === false ? "no" : "any",
    message: prefill.message ?? "",
  }
}

function EnquiryDialog({
  open,
  onOpenChange,
  prefill,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  prefill?: EnquiryPrefill
}) {
  const { t } = useI18n()
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[64] bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[65] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 text-foreground shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <DialogPrimitive.Title className="font-display text-2xl font-semibold tracking-tight">
                {t("enquiry.title")}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {t("enquiry.subtitle")}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label={t("common.close")}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          </div>
          <EnquiryForm
            key={open ? JSON.stringify(prefill ?? {}) : "closed"}
            prefill={prefill}
            onDone={() => onOpenChange(false)}
          />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export function EnquiryForm({ prefill, onDone }: { prefill?: EnquiryPrefill; onDone?: () => void }) {
  const { t, locale } = useI18n()
  const pathname = usePathname()
  const [form, setForm] = useState<FormState>(() => prefillToForm(prefill))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [result, setResult] = useState<{ reference: string; whatsappUrl: string } | null>(null)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function validate(state: FormState) {
    const next: Record<string, string> = {}
    if (state.name.trim().length < 2 || state.name.trim().length > 80) next.name = t("enquiry.invalid.name")
    if (!/^[0-9+\-()\s]{7,20}$/.test(state.phone.trim())) next.phone = t("enquiry.invalid.phone")
    if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email.trim())) next.email = t("enquiry.invalid.email")
    if (state.passengers) {
      const n = Number(state.passengers)
      if (!Number.isInteger(n) || n < 1 || n > 50) next.passengers = t("enquiry.invalid.passengers")
    }
    if (state.travelDate && state.returnDate && state.returnDate < state.travelDate) next.returnDate = t("enquiry.invalid.dates")
    if (state.message.length > 1000) next.message = t("enquiry.invalid.message")
    return next
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus("sending")
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          destination: form.destination.trim(),
          vehicle: form.vehicle === "none" ? "" : form.vehicle,
          travelDate: form.travelDate,
          returnDate: form.returnDate,
          passengers: form.passengers ? Number(form.passengers) : undefined,
          driver: form.driver === "any" ? undefined : form.driver === "yes",
          budget: form.budget.trim(),
          message: form.message.trim(),
          company: form.company,
          locale,
          sourcePage: pathname,
        }),
      })
      const data = (await response.json().catch(() => null)) as
        | { reference: string; whatsappUrl: string; error?: string }
        | null
      if (!response.ok || !data?.reference) {
        setStatus("error")
        return
      }
      setResult({ reference: data.reference, whatsappUrl: data.whatsappUrl })
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent" && result) {
    return (
      <div className="rounded-xl border border-primary/30 bg-background/50 p-6 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Check className="size-6" />
        </div>
        <h3 className="font-display text-xl font-semibold">{t("enquiry.successTitle")}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t("enquiry.successBody", { reference: result.reference })}
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-semibold" dir="ltr">
          <span className="text-muted-foreground">{t("enquiry.reference")}:</span> {result.reference}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageCircle className="size-4" />
            {t("enquiry.continueWhatsapp")}
          </a>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setForm(prefillToForm(prefill))
              setResult(null)
              setStatus("idle")
            }}
          >
            {t("enquiry.another")}
          </button>
        </div>
        {onDone ? (
          <button type="button" onClick={onDone} className="mt-4 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            {t("common.close")}
          </button>
        ) : null}
      </div>
    )
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`enquiry-${key}-error`} className="mt-1.5 text-xs text-destructive">
        {errors[key]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="label mb-2 block">
            {t("enquiry.name")} <span aria-hidden="true" className="text-primary">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className="field"
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="enquiry-phone" className="label mb-2 block">
            {t("enquiry.phone")} <span aria-hidden="true" className="text-primary">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={20}
            dir="ltr"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            className="field"
          />
          {fieldError("phone")}
        </div>
        <div>
          <label htmlFor="enquiry-email" className="label mb-2 block">
            {t("enquiry.email")} <span className="normal-case tracking-normal text-muted-foreground/70">({t("common.optional")})</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            dir="ltr"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className="field"
          />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="enquiry-passengers" className="label mb-2 block">
            {t("enquiry.passengers")}
          </label>
          <input
            id="enquiry-passengers"
            name="passengers"
            type="number"
            inputMode="numeric"
            min={1}
            max={50}
            value={form.passengers}
            onChange={(e) => update("passengers", e.target.value)}
            aria-invalid={Boolean(errors.passengers)}
            aria-describedby={errors.passengers ? "enquiry-passengers-error" : undefined}
            className="field"
          />
          {fieldError("passengers")}
        </div>
        <div>
          <label htmlFor="enquiry-destination" className="label mb-2 block">
            {t("enquiry.destination")}
          </label>
          <input
            id="enquiry-destination"
            name="destination"
            list="enquiry-destinations"
            maxLength={120}
            value={form.destination}
            onChange={(e) => update("destination", e.target.value)}
            placeholder={t("enquiry.destinationPlaceholder")}
            className="field"
          />
          <datalist id="enquiry-destinations">
            {TOURS.map((tour) => (
              <option key={tour.slug} value={tour.name} />
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="enquiry-vehicle" className="label mb-2 block">
            {t("enquiry.vehicle")}
          </label>
          <select
            id="enquiry-vehicle"
            name="vehicle"
            value={form.vehicle || "none"}
            onChange={(e) => update("vehicle", e.target.value === "none" ? "" : e.target.value)}
            className="field appearance-none"
          >
            <option value="none">{t("enquiry.vehiclePlaceholder")}</option>
            {VEHICLES.map((vehicle) => (
              <option key={vehicle.slug} value={vehicle.name}>
                {vehicle.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enquiry-travel-date" className="label mb-2 block">
            {t("enquiry.travelDate")}
          </label>
          <input
            id="enquiry-travel-date"
            name="travelDate"
            type="date"
            value={form.travelDate}
            onChange={(e) => update("travelDate", e.target.value)}
            className="field [color-scheme:dark]"
          />
        </div>
        <div>
          <label htmlFor="enquiry-return-date" className="label mb-2 block">
            {t("enquiry.returnDate")}
          </label>
          <input
            id="enquiry-return-date"
            name="returnDate"
            type="date"
            value={form.returnDate}
            min={form.travelDate || undefined}
            onChange={(e) => update("returnDate", e.target.value)}
            aria-invalid={Boolean(errors.returnDate)}
            aria-describedby={errors.returnDate ? "enquiry-returnDate-error" : undefined}
            className="field [color-scheme:dark]"
          />
          {fieldError("returnDate")}
        </div>
      </div>

      <fieldset>
        <legend className="label mb-2">{t("enquiry.driver")}</legend>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { value: "any", label: t("enquiry.driverAny") },
              { value: "yes", label: t("enquiry.driverYes") },
              { value: "no", label: t("enquiry.driverNo") },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:text-primary hover:border-primary/60"
            >
              <input
                type="radio"
                name="driver"
                value={option.value}
                checked={form.driver === option.value}
                onChange={() => update("driver", option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,200px)_1fr]">
        <div>
          <label htmlFor="enquiry-budget" className="label mb-2 block">
            {t("enquiry.budget")}
          </label>
          <input
            id="enquiry-budget"
            name="budget"
            inputMode="numeric"
            maxLength={40}
            value={form.budget}
            onChange={(e) => update("budget", e.target.value)}
            placeholder="100000"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="enquiry-message" className="label mb-2 block">
            {t("enquiry.message")}
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            maxLength={1000}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={t("enquiry.messagePlaceholder")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            className="field resize-y"
          />
          {fieldError("message")}
        </div>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="enquiry-company">Company</label>
        <input
          id="enquiry-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      {status === "error" ? (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <p>{t("enquiry.error")}</p>
          <a
            href={whatsappUrl(`${t("common.whatsappPrefill")} ${form.destination ? `- ${form.destination}` : ""}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            <MessageCircle className="size-4" />
            {t("common.whatsapp")}
          </a>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          {t("enquiry.note")} {t("enquiry.privacy")}
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary min-w-44 disabled:opacity-70">
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              {t("enquiry.submitting")}
            </>
          ) : (
            t("enquiry.submit")
          )}
        </button>
      </div>
    </form>
  )
}
