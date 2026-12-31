"use client"

import { useMemo, useState } from "react"
import { Sparkles, Wallet } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { TOURS } from "@/lib/tours"
import { estimateTrip } from "@/lib/planner"
import { formatPKR } from "@/lib/site"
import { openSamahir } from "@/lib/ui-events"

export default function TripPlanner() {
  const { t, locale } = useI18n()
  const [tourSlug, setTourSlug] = useState("hunza-valley")
  const [nights, setNights] = useState(5)
  const [travellers, setTravellers] = useState(4)
  const [budget, setBudget] = useState("")

  const budgetValue = Number(budget.replace(/[^0-9]/g, "")) || null
  const estimate = useMemo(
    () => estimateTrip({ tourSlug, nights, travellers, budget: budgetValue }),
    [tourSlug, nights, travellers, budgetValue],
  )

  const askPrompt =
    locale === "ur"
      ? `${estimate.tour.name} کے لیے ${estimate.nights} دن کا سفر ${estimate.travellers} افراد کے لیے پلان کریں${
          budgetValue ? `، بجٹ ${budgetValue} روپے ہے` : ""
        }۔ موزوں گاڑی اور حقیقی منصوبہ بتائیں۔`
      : `Plan a ${estimate.nights}-day trip to ${estimate.tour.name} for ${estimate.travellers} travellers${
          budgetValue ? ` with a budget of PKR ${budgetValue}` : ""
        }. Suggest a realistic plan and which vehicle fits.`

  const rows = [
    {
      label: t("planner.accommodation"),
      meta: t("planner.accommodationMeta", { rooms: estimate.rooms, nights: estimate.nights }),
      value: `${formatPKR(estimate.accommodation.low)} – ${formatPKR(estimate.accommodation.high).replace("PKR ", "")}`,
    },
    {
      label: t("planner.food"),
      meta: t("planner.foodMeta", {
        travellers: estimate.travellers,
        days: estimate.nights + 1,
      }),
      value: formatPKR(estimate.food),
    },
    {
      label: t("planner.fuel"),
      meta: t("planner.fuelMeta", { km: estimate.tour.planner.roadKmRoundTrip }),
      value: formatPKR(estimate.fuel),
    },
    {
      label: t("planner.activities"),
      meta: t("planner.activitiesMeta", { travellers: estimate.travellers }),
      value: formatPKR(estimate.activities),
    },
  ]

  return (
    <section id="trip-planner" className="relative border-y border-border bg-secondary/30 py-20 md:py-28">
      <div className="container">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow mb-4">{t("planner.eyebrow")}</p>
          <h2 className="section-title">{t("planner.title")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("planner.lead")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-10">
          <div className="surface p-6">
            <div className="space-y-5">
              <div>
                <label htmlFor="planner-destination" className="label mb-2 block">
                  {t("planner.destination")}
                </label>
                <select
                  id="planner-destination"
                  value={tourSlug}
                  onChange={(event) => setTourSlug(event.target.value)}
                  className="field appearance-none"
                >
                  {TOURS.map((tour) => (
                    <option key={tour.slug} value={tour.slug}>
                      {locale === "ur" ? tour.nameUr : tour.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="planner-nights" className="label">
                    {t("planner.nights")}
                  </label>
                  <span className="font-display text-sm font-semibold text-primary">{nights}</span>
                </div>
                <input
                  id="planner-nights"
                  type="range"
                  min={1}
                  max={12}
                  value={nights}
                  onChange={(event) => setNights(Number(event.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="planner-travellers" className="label">
                    {t("planner.travellers")}
                  </label>
                  <span className="font-display text-sm font-semibold text-primary">{travellers}</span>
                </div>
                <input
                  id="planner-travellers"
                  type="range"
                  min={1}
                  max={12}
                  value={travellers}
                  onChange={(event) => setTravellers(Number(event.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <label htmlFor="planner-budget" className="label mb-2 block">
                  {t("planner.budget")} <span className="normal-case tracking-normal text-muted-foreground/70">({t("common.optional")})</span>
                </label>
                <input
                  id="planner-budget"
                  type="text"
                  inputMode="numeric"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value.replace(/[^0-9]/g, "").slice(0, 9))}
                  placeholder={t("planner.budgetPlaceholder")}
                  className="field"
                  dir="ltr"
                />
                <p className="mt-2 text-xs text-muted-foreground">{t("planner.budgetHint")}</p>
              </div>
            </div>
          </div>

          <div className="surface flex flex-col p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Wallet className="size-4" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{locale === "ur" ? estimate.tour.nameUr : estimate.tour.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {estimate.tour.days} · {estimate.travellers} {t("planner.travellers")}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-border">
              {rows.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-4 py-3.5">
                  <div>
                    <dt className="text-sm font-medium text-foreground">{row.label}</dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">{row.meta}</dd>
                  </div>
                  <dd className="shrink-0 text-sm font-semibold tabular-nums text-foreground" dir="ltr">
                    {row.value}
                  </dd>
                </div>
              ))}
              <div className="flex items-start justify-between gap-4 py-3.5">
                <div>
                  <dt className="text-sm font-medium text-foreground">{t("planner.vehicleRental")}</dt>
                  <dd className="mt-0.5 text-xs text-muted-foreground">{t("planner.vehicleRentalMeta")}</dd>
                </div>
                <dd className="shrink-0 text-sm font-semibold text-primary">{t("planner.onRequest")}</dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-5">
              <p className="label">{t("planner.total")}</p>
              <p className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl" dir="ltr">
                {t("planner.totalRange", {
                  low: estimate.totalLow.toLocaleString("en-PK"),
                  high: estimate.totalHigh.toLocaleString("en-PK"),
                })}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{t("planner.excludingVehicle")}</p>
            </div>

            {budgetValue ? (
              <div className="mt-4 text-sm">
                <p className="text-muted-foreground">{t("planner.budgetIn", { amount: budgetValue.toLocaleString("en-PK") })}</p>
                <p className={`mt-1 font-semibold ${estimate.withinBudget ? "text-primary" : "text-foreground"}`}>
                  {estimate.withinBudget ? t("planner.withinBudget") : t("planner.overBudget")}
                </p>
                {estimate.withinBudget === false ? (
                  estimate.alternatives.length > 0 ? (
                    <div className="mt-3 rounded-lg border border-border bg-background/50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {t("planner.alternatives")}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm">
                        {estimate.alternatives.map((alternative) => (
                          <li key={`${alternative.tourName}-${alternative.nights}`} className="flex gap-2">
                            <span aria-hidden="true" className="text-primary">•</span>
                            <span>
                              {t("planner.altItem", {
                                tour: alternative.tourName,
                                nights: alternative.nights,
                                amount: alternative.totalLow.toLocaleString("en-PK"),
                              })}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-muted-foreground">{t("planner.noAlt")}</p>
                  )
                ) : null}
              </div>
            ) : null}

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{t("planner.disclaimer")}</p>

            <div className="mt-6">
              <button type="button" onClick={() => openSamahir(askPrompt)} className="btn-primary">
                <Sparkles className="size-4" />
                {t("planner.ask")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
