"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { whatsappUrl } from "@/lib/site"

export default function WhatsAppButton() {
  const { t } = useI18n()
  return (
    <Link
      href={whatsappUrl(t("common.whatsappPrefill"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("common.whatsapp")}
      title={t("common.whatsapp")}
      className="fixed bottom-[5.75rem] right-[1.7rem] z-40 flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-lg transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
    >
      <MessageCircle className="size-5" />
    </Link>
  )
}
