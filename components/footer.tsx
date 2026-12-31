"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { CONTACT, whatsappUrl } from "@/lib/site"
import { openSamahir } from "@/lib/ui-events"

export default function Footer() {
  const { t } = useI18n()
  const links = [
    { label: t("footer.fleet"), href: "/fleet" },
    { label: t("footer.services"), href: "/services" },
    { label: t("footer.tours"), href: "/tours" },
    { label: t("footer.about"), href: "/about" },
    { label: t("footer.contact"), href: "/contact" },
  ]

  return (
    <footer className="relative border-t border-border bg-background text-foreground">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/images/logo-kt.png" alt="Kohistan Traders" width={90} height={70} className="h-16 w-auto object-contain" />
              <span className="font-display text-lg font-semibold tracking-tight">Kohistan Traders</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{t("footer.tagline")}</p>
            <button
              type="button"
              onClick={() => openSamahir()}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              <Sparkles className="size-4" />
              {t("footer.ask")}
            </button>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t("footer.explore")}</h2>
            <ul className="flex flex-col gap-3 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link className="text-foreground/80 transition-colors hover:text-primary" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t("footer.touch")}</h2>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={CONTACT.phoneHref} className="transition-colors hover:text-foreground" dir="ltr">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-foreground" dir="ltr">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{CONTACT.cities.join(" • ")}</span>
              </li>
              <li>
                <a
                  href={whatsappUrl(t("common.whatsappPrefill"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary transition-opacity hover:opacity-80"
                >
                  {t("footer.whatsapp")}
                  <ArrowUpRight className="size-4 flip-x" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Kohistan Traders. {t("footer.rights")}
          </p>
          <p>{t("samahir.disclaimer")}</p>
        </div>
      </div>
    </footer>
  )
}
