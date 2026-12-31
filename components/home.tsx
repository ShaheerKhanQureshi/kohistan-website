"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "motion/react"
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { CATEGORIES } from "@/lib/fleet"
import { TOURS, getTour } from "@/lib/tours"
import { CONTACT, whatsappUrl } from "@/lib/site"
import { openEnquiry, openSamahir } from "@/lib/ui-events"
import { Counter, Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion"
import TripPlanner from "@/components/trip-planner"

function Hero() {
  const { t, locale } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"])
  const [tourSlug, setTourSlug] = useState(TOURS[0].slug)
  const [days, setDays] = useState(5)
  const tour = getTour(tourSlug) ?? TOURS[0]

  const quickPrompt =
    locale === "ur"
      ? `${days} دن کا سفر ${tour.nameUr} کے لیے خاندان کے ساتھ پلان کریں۔`
      : `Plan a ${days}-day trip to ${tour.name} for my family.`

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <>
      <section ref={ref} className="relative isolate flex min-h-[92svh] items-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 -z-10 will-change-transform">
          <Image
            src="/images/hero/premium-drive.png"
            alt="Premium sedan on a mountain road in northern Pakistan"
            fill
            priority
            sizes="100vw"
            className="hero-media object-cover object-[65%_center]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-background to-transparent"
        />

        <div className="container flex w-full flex-col justify-center pb-28 pt-32 lg:pb-32">
          <motion.p {...fadeUp(0)} className="eyebrow mb-6">
            {t("home.eyebrow")}
          </motion.p>
          <motion.h1
            {...fadeUp(0.08)}
            className="max-w-3xl font-display text-[2.65rem] font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            {t("home.title1")}
            <span className="block text-primary">{t("home.title2")}</span>
          </motion.h1>
          <motion.p {...fadeUp(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
            {t("home.lead")}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button type="button" onClick={() => openEnquiry()} className="btn-primary">
                {t("common.bookNow")}
                <ArrowUpRight className="size-4 flip-x" />
              </button>
            </Magnetic>
            <Link href="/fleet" className="btn-secondary">
              {t("common.exploreFleet")}
              <ArrowRight className="size-4 flip-x" />
            </Link>
            <button
              type="button"
              onClick={() => openSamahir()}
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
            >
              <Sparkles className="size-4 text-primary" />
              {t("common.askSamahir")}
            </button>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-foreground/15 pt-6 text-sm text-foreground/80"
          >
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              {t("home.trust.locations")}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4 text-primary" />
              {t("home.trust.rentals")}
            </span>
            <span className="flex items-center gap-2">
              <Users className="size-4 text-primary" />
              {t("home.trust.drivers")}
            </span>
          </motion.div>
        </div>
      </section>

      <div className="relative z-10 -mt-16 px-0">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border bg-card/95 p-5 shadow-2xl shadow-background/60 backdrop-blur-md sm:p-6"
          >
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              <Sparkles className="size-3.5" />
              {t("home.planner.label")}
            </p>
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.6fr_auto] md:items-end">
              <div>
                <label htmlFor="hero-destination" className="label mb-2 block">
                  {t("home.planner.destination")}
                </label>
                <select
                  id="hero-destination"
                  value={tourSlug}
                  onChange={(event) => setTourSlug(event.target.value)}
                  className="field appearance-none"
                >
                  {TOURS.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {locale === "ur" ? item.nameUr : item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="hero-days" className="label mb-2 block">
                  {t("home.planner.days")}
                </label>
                <select
                  id="hero-days"
                  value={days}
                  onChange={(event) => setDays(Number(event.target.value))}
                  className="field appearance-none"
                >
                  {[3, 4, 5, 7, 10].map((count) => (
                    <option key={count} value={count}>
                      {t("home.planner.daysValue", { count })}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" onClick={() => openSamahir(quickPrompt)} className="btn-primary h-[46px]">
                <Sparkles className="size-4" />
                {t("home.planner.go")}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

function StatsBand() {
  const { t } = useI18n()
  const stats = [
    { value: 10, suffix: "+", label: t("home.stats.years") },
    { value: 24, suffix: "", label: t("home.stats.fleet") },
    { value: 3, suffix: "", label: t("home.stats.cities") },
    { value: 12, suffix: "", label: t("home.stats.tours") },
  ]
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <Reveal>
          <p className="eyebrow">{t("home.stats.eyebrow")}</p>
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <p className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 max-w-[14rem] text-sm text-muted-foreground">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function FleetPreview() {
  const { t, locale } = useI18n()
  return (
    <section className="bg-secondary/30 py-20 md:py-28">
      <div className="container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">{t("home.fleet.eyebrow")}</p>
            <h2 className="section-title">{t("home.fleet.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("home.fleet.lead")}</p>
          </div>
          <Link href="/fleet" className="group inline-flex items-center gap-2 font-semibold text-primary">
            {t("home.fleet.viewAll")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 flip-x" />
          </Link>
        </div>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.slice(0, 4).map((category) => (
            <StaggerItem key={category.id}>
              <Link
                href={`/fleet#${category.id}`}
                data-cursor="Explore"
                className="group block overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/70"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">
                      {locale === "ur" ? category.labelUr : category.label}
                    </h3>
                    <ArrowUpRight className="size-5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 flip-x" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {locale === "ur" ? category.blurbUr : category.blurb}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Journey() {
  const { t } = useI18n()
  const steps = [1, 2, 3, 4].map((index) => ({
    number: `0${index}`,
    title: t(`home.journey.step${index}.title` as "home.journey.step1.title"),
    text: t(`home.journey.step${index}.text` as "home.journey.step1.text"),
  }))
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <Reveal className="max-w-xl">
          <p className="eyebrow mb-4">{t("home.journey.eyebrow")}</p>
          <h2 className="section-title">{t("home.journey.title")}</h2>
        </Reveal>

        <div className="relative mt-12">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[13px] hidden h-px bg-border lg:block" />
          <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <StaggerItem key={step.number} className="relative">
                <div className="relative mb-6 flex items-center gap-4">
                  <span className="relative z-10 flex size-7 items-center justify-center rounded-full border border-primary bg-background font-display text-[10px] font-bold text-primary">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-12">
          <Magnetic>
            <button type="button" onClick={() => openSamahir()} className="btn-primary">
              <Sparkles className="size-4" />
              {t("home.journey.cta")}
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}

function ServicesPreview() {
  const { t } = useI18n()
  const services = [
    {
      title: t("home.services.plans.title"),
      text: t("home.services.plans.text"),
      image: "/images/services/daily-rental.jpg",
      href: "/services#rental-plans",
    },
    {
      title: t("home.services.weddings.title"),
      text: t("home.services.weddings.text"),
      image: "/images/services/wedding-cars.jpg",
      href: "/services#weddings",
    },
    {
      title: t("home.services.tours.title"),
      text: t("home.services.tours.text"),
      image: "/images/services/northern-tours.jpg",
      href: "/tours",
    },
  ]
  return (
    <section className="bg-secondary/30 py-20 md:py-28">
      <div className="container">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow mb-4">{t("home.services.eyebrow")}</p>
          <h2 className="section-title">{t("home.services.title")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("home.services.lead")}</p>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <Link
                href={service.href}
                data-cursor="Discover"
                className="group block overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/70"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    {t("home.services.discover")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 flip-x" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function DestinationsPreview() {
  const { t, locale } = useI18n()
  const featured = ["hunza-valley", "skardu", "swat-valley"]
    .map((slug) => getTour(slug))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour))

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <p className="eyebrow mb-4">{t("home.tours.eyebrow")}</p>
            <h2 className="section-title">{t("home.tours.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("home.tours.lead")}</p>
          </Reveal>
          <Link href="/tours" className="group inline-flex items-center gap-2 font-semibold text-primary">
            {t("home.tours.viewAll")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 flip-x" />
          </Link>
        </div>

        <Stagger className="grid gap-5 md:grid-cols-3">
          {featured.map((tour) => {
            const prompt =
              locale === "ur"
                ? `${tour.nameUr} کے ${tour.days} کے سفر کا خاندانی پلان بنائیں۔`
                : `Plan a ${tour.days} family trip to ${tour.name}.`
            return (
              <StaggerItem key={tour.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/70">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={locale === "ur" ? tour.nameUr : tour.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
                      {tour.days}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold">
                      {locale === "ur" ? tour.nameUr : tour.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {locale === "ur" ? tour.descriptionUr : tour.description}
                    </p>
                    <div className="mt-5 flex items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => openSamahir(prompt)}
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
  )
}

function Why() {
  const { t } = useI18n()
  const features = [
    { icon: ShieldCheck, title: t("home.why.trusted.title"), text: t("home.why.trusted.text") },
    { icon: CarFront, title: t("home.why.fleet.title"), text: t("home.why.fleet.text") },
    { icon: MapPin, title: t("home.why.cities.title"), text: t("home.why.cities.text") },
    { icon: MessageCircle, title: t("home.why.help.title"), text: t("home.why.help.text") },
  ]
  return (
    <section className="bg-secondary/30 py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4">{t("home.why.eyebrow")}</p>
          <h2 className="section-title max-w-lg">{t("home.why.title")}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">{t("home.why.lead")}</p>
          <Link href="/about" className="group mt-7 inline-flex items-center gap-2 font-semibold text-primary">
            {t("home.why.cta")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 flip-x" />
          </Link>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="h-full rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60">
                <feature.icon className="size-6 text-primary" />
                <h3 className="mt-5 font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function FinalCta() {
  const { t } = useI18n()
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="eyebrow mb-4">{t("home.cta.eyebrow")}</p>
                <h2 className="section-title">{t("home.cta.title")}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{t("home.cta.lead")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => openEnquiry()} className="btn-primary">
                  {t("enquiry.open")}
                  <ArrowUpRight className="size-4 flip-x" />
                </button>
                <a href={CONTACT.phoneHref} className="btn-secondary">
                  <Phone className="size-4" />
                  {t("common.callNow")}
                </a>
                <a
                  href={whatsappUrl(t("common.whatsappPrefill"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="size-4" />
                  {t("common.whatsapp")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <FleetPreview />
      <Journey />
      <TripPlanner />
      <ServicesPreview />
      <DestinationsPreview />
      <Why />
      <FinalCta />
    </>
  )
}
