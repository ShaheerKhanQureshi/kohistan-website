"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Calendar, Check, Sparkles } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { openEnquiry, openSamahir } from "@/lib/ui-events"
import PageHero from "@/components/page-hero"
import { Reveal, Stagger, StaggerItem } from "@/components/motion"

export default function ServicesPage() {
  const { t, locale } = useI18n()

  const plans = [
    {
      id: "daily",
      title: t("svc.plan.daily.title"),
      bullets: [t("svc.plan.daily.b1"), t("svc.plan.daily.b2"), t("svc.plan.daily.b3")],
      message: locale === "ur" ? "مجھے روزانہ کار کرایہ چاہیے۔" : "I'm interested in daily car rental.",
    },
    {
      id: "weekly",
      title: t("svc.plan.weekly.title"),
      bullets: [t("svc.plan.weekly.b1"), t("svc.plan.weekly.b2"), t("svc.plan.weekly.b3")],
      message: locale === "ur" ? "مجھے ہفتہ وار کار کرایہ چاہیے۔" : "I'm interested in weekly car rental.",
    },
    {
      id: "monthly",
      title: t("svc.plan.monthly.title"),
      bullets: [t("svc.plan.monthly.b1"), t("svc.plan.monthly.b2"), t("svc.plan.monthly.b3")],
      message:
        locale === "ur" ? "مجھے ماہانہ یا سالانہ کار کرایہ چاہیے۔" : "I'm interested in monthly or yearly car rental.",
    },
  ]

  const driverOptions = [
    {
      title: t("svc.self.title"),
      image: "/images/services/self-drive.jpg",
      alt: "Self-drive car rental",
      bullets: [t("svc.self.b1"), t("svc.self.b2"), t("svc.self.b3"), t("svc.self.b4")],
      message: locale === "ur" ? "مجھے سیلف ڈرائیو گاڑی چاہیے۔" : "I'm interested in a self-drive rental.",
    },
    {
      title: t("svc.chauffeur.title"),
      image: "/images/services/chauffeur-driven.jpg",
      alt: "Chauffeur-driven car rental",
      bullets: [t("svc.chauffeur.b1"), t("svc.chauffeur.b2"), t("svc.chauffeur.b3"), t("svc.chauffeur.b4")],
      message:
        locale === "ur" ? "مجھے ڈرائیور کے ساتھ کار چاہیے۔" : "I'm interested in a car rental with a professional driver.",
    },
  ]

  const weddingCars = [
    { title: t("svc.weddings.c1"), text: t("svc.weddings.c1t"), image: "/images/cars/mercedes-c-class.jpg" },
    { title: t("svc.weddings.c2"), text: t("svc.weddings.c2t"), image: "/images/cars/audi-a4.jpg" },
    { title: t("svc.weddings.c3"), text: t("svc.weddings.c3t"), image: "/images/cars/premium-cars.jpg" },
  ]

  return (
    <>
      <PageHero
        eyebrow={t("svc.eyebrow")}
        title={t("svc.title")}
        lead={t("svc.lead")}
        image="/images/hero/services-hero-dark.png"
      />

      <section id="rental-plans" className="scroll-mt-24 pb-20 pt-14">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="section-title">{t("svc.plans.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("svc.plans.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <StaggerItem key={plan.id} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/60">
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Calendar className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{plan.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {plan.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => openEnquiry({ message: plan.message })}
                    className="btn-secondary mt-auto w-full"
                  >
                    {t("common.enquireNow")}
                  </button>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="driver-options" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="section-title">{t("svc.driver.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("svc.driver.lead")}</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {driverOptions.map((option, index) => (
              <Reveal key={option.title} delay={index * 0.08}>
                <div className="h-full overflow-hidden rounded-xl border border-border bg-card">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={option.image}
                      alt={option.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-xl font-semibold">{option.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {option.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ message: option.message })}
                      className="btn-primary mt-7 w-full"
                    >
                      {t("common.enquireNow")}
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="weddings" className="scroll-mt-24 py-20">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="section-title">{t("svc.weddings.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("svc.weddings.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {weddingCars.map((car) => (
              <StaggerItem key={car.title}>
                <div className="overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/60">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={car.image} alt={car.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold">{car.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{car.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-8">
            <div className="rounded-xl border border-border bg-secondary/40 p-7">
              <h3 className="font-display text-lg font-semibold">{t("svc.weddings.includes")}</h3>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {[t("svc.weddings.i1"), t("svc.weddings.i2"), t("svc.weddings.i3"), t("svc.weddings.i4")].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    message: locale === "ur" ? "مجھے شادی کے لیے گاڑی چاہیے۔" : "I'm interested in wedding car rental.",
                  })
                }
                className="btn-primary mt-7"
              >
                {t("svc.weddings.cta")}
                <ArrowUpRight className="size-4 flip-x" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="corporate" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="section-title">{t("svc.corporate.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("svc.corporate.lead")}</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-border bg-card p-7">
                <h3 className="font-display text-lg font-semibold">{t("svc.corporate.benefits")}</h3>
                <ul className="mt-5 space-y-3">
                  {[t("svc.corporate.b1"), t("svc.corporate.b2"), t("svc.corporate.b3"), t("svc.corporate.b4"), t("svc.corporate.b5")].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-xl border border-border bg-card p-7">
                <h3 className="font-display text-lg font-semibold">{t("svc.corporate.solutions")}</h3>
                <ul className="mt-5 space-y-3">
                  {[t("svc.corporate.s1"), t("svc.corporate.s2"), t("svc.corporate.s3"), t("svc.corporate.s4"), t("svc.corporate.s5")].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-8">
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  message: locale === "ur" ? "مجھے کارپوریٹ کار کرایہ کے ریٹ چاہیے۔" : "I'm interested in corporate car rental rates.",
                })
              }
              className="btn-primary"
            >
              {t("svc.corporate.cta")}
              <ArrowUpRight className="size-4 flip-x" />
            </button>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card px-6 py-12 sm:px-10 md:px-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <h2 className="section-title">{t("svc.cta.title")}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{t("svc.cta.lead")}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">
                    {t("svc.cta.contact")}
                  </Link>
                  <Link href="/fleet" className="btn-secondary">
                    {t("svc.cta.fleet")}
                  </Link>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openSamahir()}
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
