"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  Car,
  Hotel,
  MapPin,
  Mountain,
  Sparkles,
  Users,
} from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { REGIONS, TOURS, type Region } from "@/lib/tours"
import { whatsappUrl } from "@/lib/site"
import { openEnquiry, openSamahir } from "@/lib/ui-events"
import { Reveal, Stagger, StaggerItem } from "@/components/motion"
import PageHero from "@/components/page-hero"
import { cn } from "@/lib/utils"

const HIGHLIGHT_ICONS = [MapPin, Mountain, Camera]

export default function ToursExplorer() {
  const { t, locale } = useI18n()
  const [region, setRegion] = useState<Region | "all">("all")

  const filtered = useMemo(
    () => (region === "all" ? TOURS : TOURS.filter((tour) => tour.region === region)),
    [region],
  )

  const included = [
    { icon: Car, title: t("tours.included.1.title"), text: t("tours.included.1.text") },
    { icon: Users, title: t("tours.included.2.title"), text: t("tours.included.2.text") },
    { icon: Hotel, title: t("tours.included.3.title"), text: t("tours.included.3.text") },
    { icon: Calendar, title: t("tours.included.4.title"), text: t("tours.included.4.text") },
    { icon: MapPin, title: t("tours.included.5.title"), text: t("tours.included.5.text") },
    { icon: Camera, title: t("tours.included.6.title"), text: t("tours.included.6.text") },
  ]

  const perfectFor = [1, 2, 3].map((index) => {
    const base = index === 1 ? "family" : index === 2 ? "photo" : "corporate"
    return {
      title: t(`tours.perfect.${base}.title` as "tours.perfect.family.title"),
      text: t(`tours.perfect.${base}.text` as "tours.perfect.family.text"),
      points: [
        t(`tours.perfect.${base}.p1` as "tours.perfect.family.p1"),
        t(`tours.perfect.${base}.p2` as "tours.perfect.family.p2"),
        t(`tours.perfect.${base}.p3` as "tours.perfect.family.p3"),
      ],
    }
  })

  const customPrompt =
    locale === "ur"
      ? "کراچی سے پورے پاکستان کے لیے حسبِ ضرورت ٹور پیکیج چاہیے۔ میری ترجیحات پوچھیں۔"
      : "I'd like a custom tour package from Karachi to explore multiple destinations. Please help me plan it."

  return (
    <>
      <PageHero
        eyebrow={t("tours.eyebrow")}
        title={t("tours.title")}
        lead={t("tours.lead")}
        image="/images/hero/tours-hero.jpg"
      />

      <section className="pb-20">
        <div className="container">
          <div className="mb-10 border-y border-border py-5">
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar" role="group" aria-label={t("tours.title")}>
              <button
                type="button"
                onClick={() => setRegion("all")}
                aria-pressed={region === "all"}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  region === "all"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-foreground/75 hover:border-primary/60 hover:text-foreground",
                )}
              >
                {t("tours.filter.all")}
              </button>
              {REGIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRegion(item.id)}
                  aria-pressed={region === item.id}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    region === item.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-foreground/75 hover:border-primary/60 hover:text-foreground",
                  )}
                >
                  {locale === "ur" ? item.labelUr : item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{t("tours.popular.title")}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t("tours.popular.lead")}</p>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" step={0.06}>
            {filtered.map((tour) => {
              const name = locale === "ur" ? tour.nameUr : tour.name
              const description = locale === "ur" ? tour.descriptionUr : tour.description
              const highlights = locale === "ur" ? tour.highlightsUr : tour.highlights
              const planPrompt =
                locale === "ur"
                  ? `${tour.nameUr} کے ${tour.days} کے سفر کا خاندانی پلان بنائیں اور موزوں گاڑی بتائیں۔`
                  : `Plan a ${tour.days} family trip to ${tour.name}. Suggest which vehicle fits and what it will cost.`
              return (
                <StaggerItem key={tour.slug} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/60">
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={tour.image}
                        alt={name}
                        fill
                        sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
                        {tour.days}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold">{name}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                      <p className="label mt-5">{t("tours.highlights")}</p>
                      <ul className="mt-2.5 space-y-2 text-sm text-foreground/85">
                        {highlights.map((highlight, index) => {
                          const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length]
                          return (
                            <li key={highlight} className="flex items-start gap-2.5">
                              <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                              <span>{highlight}</span>
                            </li>
                          )
                        })}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                        <button
                          type="button"
                          onClick={() => openSamahir(planPrompt)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
                        >
                          <Sparkles className="size-4" />
                          {t("common.planThisTrip")}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEnquiry({ destination: tour.name })}
                          className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                        >
                          {t("common.enquire")}
                          <ArrowUpRight className="size-4 flip-x" />
                        </button>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">{t("tours.included.eyebrow")}</p>
            <h2 className="section-title">{t("tours.included.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("tours.included.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="h-full rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60">
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="section-title">{t("tours.perfect.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("tours.perfect.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {perfectFor.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="h-full rounded-xl border border-border bg-card p-7">
                  <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-foreground/85">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-primary">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-4 justify-center">{t("tours.eyebrow")}</p>
            <h2 className="section-title">{t("tours.custom.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("tours.custom.lead")}</p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-border bg-card p-7">
                <h3 className="font-display text-lg font-semibold">{t("tours.custom.benefitsTitle")}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-foreground/85">
                  {[t("tours.custom.b1"), t("tours.custom.b2"), t("tours.custom.b3"), t("tours.custom.b4")].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-xl border border-border bg-card p-7">
                <h3 className="font-display text-lg font-semibold">{t("tours.custom.processTitle")}</h3>
                <ol className="mt-4 space-y-2.5 text-sm text-foreground/85">
                  {[t("tours.custom.p1"), t("tours.custom.p2"), t("tours.custom.p3"), t("tours.custom.p4")].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-10 text-center">
            <button
              type="button"
              onClick={() =>
                locale === "ur"
                  ? openEnquiry({ message: "مجھے کراچی سے پورے پاکستان کے لیے حسبِ ضرورت ٹور پیکیج چاہیے۔" })
                  : openEnquiry({ message: "I'd like a custom tour package from Karachi to explore multiple destinations." })
              }
              className="btn-primary"
            >
              {t("tours.custom.cta")}
              <ArrowUpRight className="size-4 flip-x" />
            </button>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="container">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card px-6 py-12 sm:px-10 md:px-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <h2 className="section-title">{t("tours.cta.title")}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{t("tours.cta.lead")}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl(
                      locale === "ur"
                        ? "السلام علیکم، مجھے شمالی علاقوں کے ٹور پیکیج کے بارے میں جاننا ہے۔"
                        : "Hello, I'm interested in northern area tour packages.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {t("tours.cta.whatsapp")}
                  </a>
                  <Link href="/contact" className="btn-secondary">
                    {t("tours.cta.contact")}
                    <ArrowRight className="size-4 flip-x" />
                  </Link>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openSamahir(customPrompt)}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
              >
                <Sparkles className="size-4" />
                {t("common.askSamahir")}
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
