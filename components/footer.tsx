import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"

const links = [{ label: "Home", href: "/" }, { label: "Our Fleet", href: "/fleet" }, { label: "Services", href: "/services" }, { label: "About Us", href: "/about" }, { label: "Tour Packages", href: "/tours" }, { label: "Contact Us", href: "/contact" }]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3"><Image src="/images/logo-kt.png" alt="Kohistan Traders" width={90} height={70} className="h-16 w-auto object-contain" /><span className="text-lg font-bold">Kohistan Traders</span></Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">Your trusted car rental partner across Pakistan. From everyday journeys to special occasions, find a vehicle for the road ahead.</p>
          </div>
          <div><h2 className="mb-5 text-sm font-semibold uppercase tracking-widest">Explore</h2><ul className="flex flex-col gap-3">{links.map((link) => <li key={link.href}><Link className="text-muted-foreground transition-colors hover:text-primary" href={link.href}>{link.label}</Link></li>)}</ul></div>
          <div><h2 className="mb-5 text-sm font-semibold uppercase tracking-widest">Get in touch</h2><ul className="flex flex-col gap-4 text-muted-foreground"><li className="flex items-start gap-3"><Phone className="mt-1 size-4 shrink-0 text-primary" /><a href="tel:+923003712954">0300-3712954</a></li><li className="flex items-start gap-3"><Mail className="mt-1 size-4 shrink-0 text-primary" /><a href="mailto:shaheerkq@gmail.com">shaheerkq@gmail.com</a></li><li className="flex items-start gap-3"><MapPin className="mt-1 size-4 shrink-0 text-primary" /><span>Karachi • Lahore • Islamabad</span></li><li><a href="https://wa.me/923003712954" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary">WhatsApp us <ArrowUpRight className="size-4" /></a></li></ul></div>
        </div>
        <div className="mt-14 border-t border-border pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} Kohistan Traders. All rights reserved.</div>
      </div>
    </footer>
  )
}
