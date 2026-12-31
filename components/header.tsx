"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { ArrowUpRight, Menu, Phone } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { CONTACT, whatsappUrl } from "@/lib/site"
import type { MessageKey } from "@/lib/i18n/messages"

const navigation: { key: MessageKey; href: string }[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.fleet", href: "/fleet" },
  { key: "nav.services", href: "/services" },
  { key: "nav.tours", href: "/tours" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
]

function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className={cn(
        "flex items-center rounded-full border border-border/80 bg-background/50 p-0.5 text-[11px] font-semibold",
        compact && "text-xs",
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t("nav.switchToEn")}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {t("nav.langEn")}
      </button>
      <button
        type="button"
        onClick={() => setLocale("ur")}
        aria-pressed={locale === "ur"}
        aria-label={t("nav.switchToUr")}
        className={cn(
          "rounded-full px-2.5 py-1 font-urdu transition-colors",
          locale === "ur" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {t("nav.langUr")}
      </button>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { t } = useI18n()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const solid = scrolled || pathname !== "/"

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        solid
          ? "border-b border-border/80 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-background/70 to-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t("a11y.skip")}
      </a>
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Kohistan Traders home">
          <Image
            src="/images/logo-kt.png"
            alt=""
            width={72}
            height={64}
            className="h-14 w-auto object-contain"
            priority
          />
          <span className="hidden text-sm font-bold uppercase leading-tight tracking-[0.16em] text-foreground sm:block">
            Kohistan
            <span className="block text-[11px] font-medium tracking-[0.22em] text-muted-foreground">Traders</span>
          </span>
        </Link>

        <nav aria-label={t("nav.main")} className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap py-1.5 text-sm font-medium transition-colors hover:text-primary",
                  active ? "text-foreground" : "text-foreground/70",
                )}
              >
                {t(item.key)}
                {active ? (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 xl:flex">
          <LanguageToggle />
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-foreground/90 transition-colors hover:text-primary"
          >
            <Phone className="size-4 text-primary" />
            {t("nav.call")}
          </a>
          <a
            href={whatsappUrl(t("common.whatsappPrefill"))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary whitespace-nowrap !px-5 !py-2.5"
          >
            {t("nav.book")}
            <ArrowUpRight className="size-4 flip-x" />
          </a>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t("nav.menu")} className="text-foreground">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(20rem,90vw)] border-border bg-background text-foreground">
              <SheetTitle className="text-left font-display text-lg">Kohistan Traders</SheetTitle>
              <nav aria-label={t("nav.mobile")} className="mt-8 flex flex-col gap-1">
                {navigation.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-secondary",
                        active && "text-primary",
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  )
                })}
              </nav>
              <div className="mt-8 flex flex-col gap-3">
                <a href={CONTACT.phoneHref} className="btn-secondary text-center">
                  <Phone className="size-4" />
                  {t("nav.call")}
                </a>
                <a
                  href={whatsappUrl(t("common.whatsappPrefill"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-center"
                >
                  {t("nav.book")}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
