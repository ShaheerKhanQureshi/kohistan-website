"use client"

import Image from "next/image"
import Link from "next/link"
import { Award, CarFront, Check, Headphones, MapPin, MessageCircle, SlidersHorizontal, UserCheck } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { TEAM, whatsappUrl } from "@/lib/site"
import PageHero from "@/components/page-hero"
import { Reveal, Stagger, StaggerItem } from "@/components/motion"

export default function AboutPage() {
  const { t } = useI18n()

  const roleKeys = ["about.role.founder", "about.role.md", "about.role.ops"] as const
  const leaderKeys = ["about.leader.1", "about.leader.2", "about.leader.3"] as const

  const whyItems = [
    { icon: Award, title: t("about.why.1.title"), text: t("about.why.1.text") },
    { icon: CarFront, title: t("about.why.2.title"), text: t("about.why.2.text") },
    { icon: MapPin, title: t("about.why.3.title"), text: t("about.why.3.text") },
    { icon: UserCheck, title: t("about.why.4.title"), text: t("about.why.4.text") },
    { icon: SlidersHorizontal, title: t("about.why.5.title"), text: t("about.why.5.text") },
    { icon: Headphones, title: t("about.why.6.title"), text: t("about.why.6.text") },
  ]

  return (
    <>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        lead={t("about.lead")}
        image="/images/hero/about-hero-dark.png"
      />

      <section className="pb-20 pt-14">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="section-title">{t("about.story.title")}</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>{t("about.story.p1")}</p>
              <p>{t("about.story.p2")}</p>
              <p>{t("about.story.p3")}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
              <Image
                src="/images/about/company-story.jpg"
                alt="Kohistan Traders company story"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
              <Image
                src="/images/about/mission-vision.jpg"
                alt="Our mission and vision"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <h2 className="section-title">{t("about.mission.title")}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{t("about.mission.lead")}</p>
            <ul className="mt-6 space-y-3.5">
              {[t("about.mission.b1"), t("about.mission.b2"), t("about.mission.b3"), t("about.mission.b4"), t("about.mission.b5")].map(
                (item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal className="mb-12 text-center">
            <h2 className="section-title">{t("about.team.title")}</h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {TEAM.map((member, index) => (
              <StaggerItem key={member.name} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/60">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl font-semibold">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-primary">{t(roleKeys[index])}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(leaderKeys[index])}</p>
                    <a
                      href={whatsappUrl(`Hello ${member.name.split(" ")[0]}, I'd like to enquire about a car rental.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-6 w-full"
                    >
                      <MessageCircle className="size-4" />
                      {t("about.team.whatsapp")}
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container">
          <Reveal className="mb-12 text-center">
            <h2 className="section-title">{t("about.why.title")}</h2>
          </Reveal>
          <Reveal className="mb-10">
            <div className="relative aspect-[21/9] overflow-hidden rounded-xl border border-border">
              <Image
                src="/images/about/why-choose-us.jpg"
                alt="Why choose Kohistan Traders"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="h-full rounded-xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/60">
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
          <Reveal>
            <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-10">
              <h2 className="section-title">{t("about.cta.title")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t("about.cta.lead")}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary">
                  {t("about.cta.contact")}
                </Link>
                <Link href="/fleet" className="btn-secondary">
                  {t("about.cta.fleet")}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
