"use client"

import Image from "next/image"
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { CONTACT, TEAM, whatsappUrl } from "@/lib/site"
import PageHero from "@/components/page-hero"
import { EnquiryForm } from "@/components/enquiry"
import { Reveal, Stagger, StaggerItem } from "@/components/motion"

export default function ContactPage() {
  const { t, locale } = useI18n()
  const roleKeys = ["about.role.founder", "about.role.md", "about.role.ops"] as const

  const offices = [
    { title: t("contact.office.c1.title"), text: t("contact.office.c1.text"), image: "/images/contact/office-1.jpg" },
    { title: t("contact.office.c2.title"), text: t("contact.office.c2.text"), image: "/images/contact/office-2.jpg" },
    { title: t("contact.office.c3.title"), text: t("contact.office.c3.text"), image: "/images/contact/customer-service.jpg" },
  ]

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        lead={t("contact.lead")}
        image="/images/hero/contact-hero-dark.png"
      />

      <section className="pb-20 pt-14">
        <div className="container grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight">{t("contact.getInTouch")}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{t("contact.lead2")}</p>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </Reveal>

          <Stagger className="flex flex-col gap-5">
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{t("contact.email.title")}</h3>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-1 inline-block break-all text-sm font-medium text-primary underline-offset-4 hover:underline"
                  dir="ltr"
                >
                  {CONTACT.email}
                </a>
                <p className="mt-2 text-xs text-muted-foreground">{t("contact.email.hint")}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{t("contact.locations.title")}</h3>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {CONTACT.cities.map((city) => (
                    <li key={city}>{city}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">{t("contact.locations.hint")}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{t("contact.hours.title")}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t("contact.hours.text")}</p>
                <p className="mt-2 text-xs text-muted-foreground">{t("contact.hours.hint")}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="size-5 shrink-0 text-primary" />
                  <a href={CONTACT.phoneHref} className="font-display text-lg font-semibold" dir="ltr">
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
                <a href={CONTACT.phoneHref} className="btn-primary !px-5 !py-2.5">
                  {t("common.callNow")}
                </a>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mb-12 text-center">
            <h2 className="section-title">{t("contact.whatsapp.title")}</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">{t("contact.whatsapp.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {TEAM.map((member, index) => (
              <StaggerItem key={member.name} className="h-full">
                <div className="flex h-full flex-col items-center rounded-xl border border-border bg-card p-7 text-center">
                  <div className="relative size-20 overflow-hidden rounded-full border border-primary/40">
                    <Image src={member.image} alt={member.name} fill sizes="80px" className="object-cover object-top" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{t(roleKeys[index])}</p>
                  <a
                    href={whatsappUrl(
                      locale === "ur"
                        ? `السلام علیکم ${member.name.split(" ")[0]}، مجھے کار کرایہ کے بارے میں پوچھنا ہے۔`
                        : `Hello ${member.name.split(" ")[0]}, I'd like to enquire about a car rental.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-5 w-full !px-4 !text-[13px]"
                    dir="ltr"
                  >
                    <MessageCircle className="size-4" />
                    WhatsApp: {member.phoneDisplay}
                  </a>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal className="mb-12 text-center">
            <h2 className="section-title">{t("contact.office.title")}</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">{t("contact.office.lead")}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {offices.map((office) => (
              <StaggerItem key={office.title}>
                <div className="group relative h-72 overflow-hidden rounded-xl border border-border">
                  <Image
                    src={office.image}
                    alt={office.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-lg font-semibold">{office.title}</h3>
                    <p className="mt-1 text-sm text-foreground/75">{office.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="section-title">{t("contact.map.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("contact.locations.note")}</p>
            <a
              href={whatsappUrl(
                locale === "ur"
                  ? "السلام علیکم، مجھے آپ کے دفتر کے مقام اور دستیابی کے بارے میں جاننا ہے۔"
                  : "Hello, I'd like location details and availability in my city.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-7"
            >
              <MessageCircle className="size-4" />
              {t("contact.map.cta")}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-10">
              <h2 className="section-title">{t("contact.cta.title")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t("contact.cta.lead")}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={CONTACT.phoneHref} className="btn-primary">
                  <Phone className="size-4" />
                  {t("common.callNow")}
                </a>
                <a
                  href={whatsappUrl(
                    locale === "ur"
                      ? "السلام علیکم، مجھے کار کرایہ کے ریٹ اور دستیابی جاننی ہے۔"
                      : "Hello, I'd like to know your rates and availability.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="size-4" />
                  {t("common.whatsapp")}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
