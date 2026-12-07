"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, Phone } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Our Fleet", href: "/fleet" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Tours", href: "/tours" },
  { name: "Contact", href: "/contact" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Kohistan Traders home">
          <Image src="/images/logo-kt.png" alt="" width={68} height={60} className="h-14 w-auto object-contain" priority />
          <span className="hidden text-sm font-bold uppercase tracking-[0.16em] text-foreground sm:block">Kohistan <span className="block text-xs font-medium tracking-[0.22em] text-muted-foreground">Traders</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={cn("text-sm font-medium transition-colors hover:text-primary", pathname === item.href ? "text-primary" : "text-foreground/80")}>{item.name}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:+923003712954" className="flex items-center gap-2 text-sm font-medium text-foreground"><Phone className="size-4 text-primary" /> Call Now</a>
          <a href="https://wa.me/923003712954" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">Book on WhatsApp <ArrowUpRight className="size-4" /></a>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation"><Menu className="size-6" /></Button></SheetTrigger>
          <SheetContent side="right" className="w-[min(20rem,90vw)] border-border bg-background text-foreground">
            <SheetTitle className="text-left">Kohistan Traders</SheetTitle>
            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-2">
              {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={cn("rounded-lg px-3 py-3 text-base font-medium hover:bg-secondary", pathname === item.href && "text-primary")}>{item.name}</Link>)}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <a href="tel:+923003712954" className="btn-secondary text-center">Call Now</a>
              <a href="https://wa.me/923003712954" target="_blank" rel="noopener noreferrer" className="btn-primary text-center">Book on WhatsApp</a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
