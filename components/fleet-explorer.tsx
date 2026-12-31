"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Check, MessageCircle, Plus, Search, Sparkles, X } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { CATEGORIES, VEHICLES, getCategory, type CategoryId, type Vehicle } from "@/lib/fleet"
import { CONTACT, whatsappUrl } from "@/lib/site"
import { openEnquiry, openSamahir } from "@/lib/ui-events"
import { Tilt } from "@/components/motion"
import PageHero from "@/components/page-hero"
import { cn } from "@/lib/utils"

const SPEC_UR: Record<string, string> = {
  "Manual/Auto": "مینول/آٹو",
  Automatic: "آٹومیٹک",
  Auto: "آٹو",
  Manual: "مینول",
  Petrol: "پٹرول",
  Diesel: "ڈیزل",
  "Diesel/Petrol": "ڈیزل/پٹرول",
  Van: "وین",
  Bus: "بس",
  MPV: "MPV",
}

function localizeSpec(value: string, locale: "en" | "ur") {
  return locale === "ur" ? (SPEC_UR[value] ?? value) : value
}

type Spec = { label: string; value: string }

function vehicleSpecs(vehicle: Vehicle, t: (key: Parameters<ReturnType<typeof useI18n>["t"]>[0]) => string, locale: "en" | "ur"): Spec[] {
  const specs: Spec[] = [
    { label: t("common.spec.transmission"), value: localizeSpec(vehicle.transmission, locale) },
    { label: t("common.spec.fuel"), value: localizeSpec(vehicle.fuel, locale) },
    { label: t("common.spec.seats"), value: t("common.seatsUnit").replace("{count}", String(vehicle.seats)) },
  ]
  if (vehicle.ac) specs.push({ label: t("common.spec.ac"), value: t("common.yes") })
  if (vehicle.fourByFour) specs.push({ label: t("common.spec.fourByFour"), value: t("common.yes") })
  if (vehicle.driverIncluded) specs.push({ label: t("common.spec.driver"), value: t("common.yes") })
  if (vehicle.bodyType) specs.push({ label: t("common.spec.category"), value: localizeSpec(vehicle.bodyType, locale) })
  return specs
}

export default function FleetExplorer() {
  const { t, locale } = useI18n()
  const [category, setCategory] = useState<CategoryId | "all">("all")
  const [query, setQuery] = useState("")
  const [compare, setCompare] = useState<string[]>([])
  const [detail, setDetail] = useState<Vehicle | null>(null)
  const [compareOpen, setCompareOpen] = useState(false)
  const [limitNotice, setLimitNotice] = useState(false)

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1)
      if (CATEGORIES.some((item) => item.id === hash)) setCategory(hash as CategoryId)
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useEffect(() => {
    if (!limitNotice) return
    const timer = window.setTimeout(() => setLimitNotice(false), 3500)
    return () => window.clearTimeout(timer)
  }, [limitNotice])

  function selectCategory(next: CategoryId | "all") {
    setCategory(next)
    window.history.replaceState(null, "", next === "all" ? window.location.pathname : `#${next}`)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return VEHICLES.filter((vehicle) => {
      const inCategory = category === "all" || vehicle.category === category
      const matchesQuery = !q || vehicle.name.toLowerCase().includes(q)
      return inCategory && matchesQuery
    })
  }, [category, query])

  function toggleCompare(slug: string) {
    setCompare((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug)
      if (current.length >= 3) {
        setLimitNotice(true)
        return current
      }
      return [...current, slug]
    })
  }

  const compareVehicles = compare.map((slug) => VEHICLES.find((vehicle) => vehicle.slug === slug)).filter(Boolean) as Vehicle[]

  function enquire(vehicle: Vehicle) {
    setDetail(null)
    setCompareOpen(false)
    openEnquiry({ vehicle: vehicle.slug })
  }

  function ask(vehicle: Vehicle) {
    setDetail(null)
    const prompt =
      locale === "ur"
        ? `${vehicle.name} کے بارے میں بتائیں: کیا یہ شمالی علاقوں کے خاندانی سفر کے لیے موزوں ہے اور کرائے کا ریٹ کیسے معلوم ہوگا؟`
        : `Tell me about the ${vehicle.name}: is it suitable for a family trip to the northern areas, and how do I get a rental quote?`
    openSamahir(prompt)
  }

  return (
    <>
      <PageHero
        eyebrow={t("fleet.eyebrow")}
        title={t("fleet.title")}
        lead={t("fleet.lead")}
        image="/images/hero/fleet-hero-dark.png"
      >
        <p className="mt-6 max-w-2xl rounded-xl border border-border bg-card/70 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          {t("fleet.rateNote")}
        </p>
      </PageHero>

      <section className="pb-24">
        <div className="container">
          <div className="mb-8 flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar" role="group" aria-label={t("common.spec.category")}>
              <button
                type="button"
                onClick={() => selectCategory("all")}
                aria-pressed={category === "all"}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  category === "all"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-foreground/75 hover:border-primary/60 hover:text-foreground",
                )}
              >
                {t("fleet.all")}
              </button>
              {CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectCategory(item.id)}
                  aria-pressed={category === item.id}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    category === item.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-foreground/75 hover:border-primary/60 hover:text-foreground",
                  )}
                >
                  {locale === "ur" ? item.labelUr : item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-full sm:w-64">
                <label htmlFor="fleet-search" className="sr-only">
                  {t("fleet.searchLabel")}
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  id="fleet-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("fleet.search")}
                  className="field !py-2.5 !pl-9"
                />
              </div>
              <p className="hidden shrink-0 text-sm text-muted-foreground sm:block">
                {t("fleet.vehiclesLabel", { count: filtered.length })}
              </p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-6 py-16 text-center text-sm text-muted-foreground">
              {t("fleet.empty")}
            </p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((vehicle) => {
                const categoryMeta = getCategory(vehicle.category)
                const selected = compare.includes(vehicle.slug)
                const specs = vehicleSpecs(vehicle, t, locale).slice(0, 3)
                return (
                  <li key={vehicle.slug}>
                    <Tilt max={4} className="h-full">
                      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/60">
                        <button
                          type="button"
                          onClick={() => setDetail(vehicle)}
                          aria-label={`${t("common.viewDetails")}: ${vehicle.name}`}
                          className="group relative block h-52 w-full overflow-hidden text-left"
                        >
                          <Image
                            src={vehicle.image}
                            alt={vehicle.name}
                            fill
                            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
                            {locale === "ur" ? categoryMeta.labelUr : categoryMeta.label}
                          </span>
                          {vehicle.bodyType ? (
                            <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                              {vehicle.bodyType}
                            </span>
                          ) : null}
                        </button>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h2 className="font-display text-lg font-semibold leading-snug">
                              <button type="button" onClick={() => setDetail(vehicle)} className="text-left hover:text-primary">
                                {vehicle.name}
                              </button>
                            </h2>
                            <p className="shrink-0 text-right">
                              <span className="block text-sm font-semibold text-primary">{t("common.rateOnRequest")}</span>
                            </p>
                          </div>

                          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                            {specs.map((spec) => (
                              <li key={spec.label}>
                                <span className="text-muted-foreground/70">{spec.label}:</span>{" "}
                                <span className="font-medium text-foreground/85">{spec.value}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-auto flex items-center gap-2 pt-5">
                            <button type="button" onClick={() => enquire(vehicle)} className="btn-primary flex-1 !px-4 !py-2.5">
                              {t("common.requestQuote")}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCompare(vehicle.slug)}
                              aria-pressed={selected}
                              aria-label={`${selected ? t("common.removeFromCompare") : t("common.addToCompare")}: ${vehicle.name}`}
                              title={selected ? t("common.removeFromCompare") : t("common.addToCompare")}
                              className={cn(
                                "flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors",
                                selected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border text-foreground/75 hover:border-primary hover:text-primary",
                              )}
                            >
                              {selected ? <Check className="size-4" /> : <Plus className="size-4" />}
                            </button>
                          </div>
                        </div>
                      </article>
                    </Tilt>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      {compareVehicles.length > 0 ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-border bg-card/95 py-2 pl-5 pr-2 shadow-2xl backdrop-blur">
            <span className="text-sm font-medium text-foreground">
              {t("fleet.compare.selected", { count: compareVehicles.length })}
            </span>
            <button
              type="button"
              onClick={() => setCompare([])}
              className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {t("common.clear")}
            </button>
            <button type="button" onClick={() => setCompareOpen(true)} className="btn-primary !px-5 !py-2">
              {t("fleet.compare.cta", { count: compareVehicles.length })}
            </button>
          </div>
        </div>
      ) : null}

      {limitNotice ? (
        <div role="status" className="fixed left-1/2 top-24 z-50 -translate-x-1/2 rounded-full border border-primary/40 bg-card px-5 py-2.5 text-sm text-foreground shadow-xl">
          {t("fleet.compare.max")}
        </div>
      ) : null}

      <VehicleDialog
        vehicle={detail}
        onClose={() => setDetail(null)}
        onEnquire={enquire}
        onAsk={ask}
      />

      <CompareDialog
        open={compareOpen}
        onOpenChange={setCompareOpen}
        vehicles={compareVehicles}
        onEnquire={enquire}
      />
    </>
  )
}

function VehicleDialog({
  vehicle,
  onClose,
  onEnquire,
  onAsk,
}: {
  vehicle: Vehicle | null
  onClose: () => void
  onEnquire: (vehicle: Vehicle) => void
  onAsk: (vehicle: Vehicle) => void
}) {
  const { t, locale } = useI18n()
  if (!vehicle) return null
  const categoryMeta = getCategory(vehicle.category)
  const specs = vehicleSpecs(vehicle, t, locale)
  const whatsappMessage = `Hello Kohistan Traders, I'm interested in renting a ${vehicle.name}. Please share the rate and availability.`

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[64] bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[65] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card text-foreground shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <div className="relative h-60 sm:h-72">
            <Image src={vehicle.image} alt={vehicle.name} fill sizes="(min-width: 768px) 768px, 100vw" className="rounded-t-2xl object-cover" />
            <div aria-hidden="true" className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-card via-card/20 to-transparent" />
            <DialogPrimitive.Close
              aria-label={t("common.close")}
              className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {locale === "ur" ? categoryMeta.labelUr : categoryMeta.label}
              </span>
              {vehicle.bodyType ? (
                <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground/80">
                  {localizeSpec(vehicle.bodyType, locale)}
                </span>
              ) : null}
            </div>
            <DialogPrimitive.Title className="mt-4 font-display text-3xl font-semibold tracking-tight">
              {vehicle.name}
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="mt-2 text-sm text-muted-foreground">
              {vehicle.driverIncluded ? t("fleet.detail.driverIncluded") : t("fleet.detail.noDriver")}
            </DialogPrimitive.Description>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5 sm:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="label">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold">{t("fleet.detail.included")}</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                  {[t("fleet.detail.includedList1"), t("fleet.detail.includedList2")].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold">{t("fleet.detail.confirm")}</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                  {[t("fleet.detail.confirmList1"), t("fleet.detail.confirmList2")].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-5">
              <div>
                <p className="font-display text-lg font-semibold text-primary">{t("common.rateOnRequest")}</p>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">{t("fleet.detail.rateExplain")}</p>
              </div>
              <p className="text-xs text-muted-foreground">{CONTACT.phoneDisplay}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => onEnquire(vehicle)} className="btn-primary">
                {t("common.requestQuote")}
              </button>
              <button type="button" onClick={() => onAsk(vehicle)} className="btn-secondary">
                <Sparkles className="size-4" />
                {t("fleet.detail.ask")}
              </button>
              <a href={whatsappUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle className="size-4" />
                {t("common.whatsapp")}
              </a>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function CompareDialog({
  open,
  onOpenChange,
  vehicles,
  onEnquire,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  vehicles: Vehicle[]
  onEnquire: (vehicle: Vehicle) => void
}) {
  const { t, locale } = useI18n()
  const rows: { label: string; value: (vehicle: Vehicle) => string }[] = [
    {
      label: t("common.spec.category"),
      value: (v) => {
        const meta = getCategory(v.category)
        return locale === "ur" ? meta.labelUr : meta.label
      },
    },
    { label: t("common.spec.seats"), value: (v) => t("common.seatsUnit").replace("{count}", String(v.seats)) },
    { label: t("common.spec.transmission"), value: (v) => localizeSpec(v.transmission, locale) },
    { label: t("common.spec.fuel"), value: (v) => localizeSpec(v.fuel, locale) },
    { label: t("common.spec.ac"), value: (v) => (v.ac ? t("common.yes") : "—") },
    { label: t("common.spec.fourByFour"), value: (v) => (v.fourByFour ? t("common.yes") : "—") },
    { label: t("common.spec.driver"), value: (v) => (v.driverIncluded ? t("common.yes") : "—") },
    { label: t("common.rateOnRequest"), value: () => t("common.rateOnRequest") },
  ]

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[64] bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[65] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 text-foreground shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <DialogPrimitive.Title className="font-display text-2xl font-semibold tracking-tight">
                {t("fleet.compare.title")}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-1.5 text-sm text-muted-foreground">
                {t("fleet.compare.lead")}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label={t("common.close")}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          </div>

          {vehicles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted-foreground">
              {t("fleet.compare.empty")}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="label py-3 pr-4 font-semibold">
                      {t("fleet.compare.feature")}
                    </th>
                    {vehicles.map((vehicle) => (
                      <th key={vehicle.slug} scope="col" className="min-w-[150px] py-3 pr-4 align-bottom">
                        <div className="relative mb-2 h-20 overflow-hidden rounded-lg border border-border">
                          <Image src={vehicle.image} alt="" fill sizes="200px" className="object-cover" />
                        </div>
                        <span className="font-display text-base font-semibold">{vehicle.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-border/70">
                      <th scope="row" className="py-3 pr-4 text-left text-muted-foreground">
                        {row.label}
                      </th>
                      {vehicles.map((vehicle) => (
                        <td key={vehicle.slug} className="py-3 pr-4 font-medium text-foreground">
                          {row.value(vehicle)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td />
                    {vehicles.map((vehicle) => (
                      <td key={vehicle.slug} className="pt-4 pr-4">
                        <button type="button" onClick={() => onEnquire(vehicle)} className="btn-primary !px-4 !py-2 text-xs">
                          {t("common.requestQuote")}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
