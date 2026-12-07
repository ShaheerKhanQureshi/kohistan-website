import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CalendarDays, CarFront, MapPin, MessageCircle, ShieldCheck } from "lucide-react"

const categories = [
  { title: "Economy", description: "Suzuki Alto, Daihatsu Mira, WagonR", image: "/images/cars/economy-cars.jpg", href: "/fleet#economy" },
  { title: "Mid-Range", description: "Suzuki Cultus, Honda City, Toyota Yaris", image: "/images/cars/mid-range-cars.jpg", href: "/fleet#mid-range" },
  { title: "Executive", description: "Toyota Corolla, Honda Civic and more", image: "/images/cars/executive-cars.jpg", href: "/fleet#executive" },
  { title: "Premium & 4x4", description: "Toyota Revo, Prado, Fortuner", image: "/images/cars/premium-cars.jpg", href: "/fleet#premium" },
]
const services = [
  { title: "Flexible rental plans", text: "Daily, weekly, monthly and yearly options for the way you travel.", image: "/images/services/daily-rental.jpg", href: "/services#rental-plans" },
  { title: "Weddings & events", text: "Make the occasion memorable with our premium car selection.", image: "/images/services/wedding-cars.jpg", href: "/services#weddings" },
  { title: "Tour packages", text: "Explore Pakistan with vehicles and experienced drivers.", image: "/images/services/northern-tours.jpg", href: "/tours" },
]

export function HomeHero() {
  return <section className="home-hero relative isolate overflow-hidden">
    <Image src="/images/hero/premium-drive.png" alt="Premium sedan on a mountain road" fill priority sizes="100vw" className="object-cover object-[65%_center]" />
    <div className="home-hero-overlay absolute inset-0" />
    <div className="container relative flex min-h-[620px] items-center py-20 lg:min-h-[690px]">
      <div className="max-w-2xl animate-fade-in">
        <p className="eyebrow mb-6"><span className="inline-block h-px w-8 bg-primary" /> PREMIUM CAR RENTAL IN PAKISTAN</p>
        <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">Drive Your Journey.<br /><span className="text-primary">Experience the Freedom.</span></h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">From everyday drives to unforgettable escapes, find the right car for every journey with Kohistan Traders.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="https://wa.me/923003712954?text=Hello%2C%20I%27d%20like%20to%20book%20a%20car%20rental." target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-3">Book Your Car <ArrowUpRight className="size-4" /></a><Link href="/fleet" className="btn-secondary inline-flex items-center gap-3">Explore Our Fleet <ArrowRight className="size-4" /></Link></div>
      </div>
    </div>
    <div className="container relative pb-8"><div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-foreground/20 pt-6 text-sm text-foreground/80"><span className="flex items-center gap-2"><MapPin className="size-4 text-primary" /> Karachi • Lahore • Islamabad</span><span className="flex items-center gap-2"><CalendarDays className="size-4 text-primary" /> Daily to yearly rentals</span></div></div>
  </section>
}

export function HomeFleet() {
  return <section className="bg-background py-20 md:py-28"><div className="container"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow mb-4">THE RIGHT CAR FOR EVERY ROAD</p><h2 className="section-title">Find your kind of drive.</h2><p className="mt-4 max-w-xl text-muted-foreground">From city commutes to mountain roads, explore a fleet built around your journey.</p></div><Link href="/fleet" className="inline-flex items-center gap-2 font-semibold text-primary">View full fleet <ArrowRight className="size-4" /></Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <Link href={category.href} key={category.title} className="fleet-preview group overflow-hidden rounded-2xl border border-border bg-card"><div className="relative h-48 overflow-hidden"><Image src={category.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="p-5"><div className="flex items-center justify-between gap-2"><h3 className="text-xl font-semibold">{category.title}</h3><ArrowUpRight className="size-5 text-primary" /></div><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.description}</p></div></Link>)}</div></div></section>
}

export function HomeServices() {
  return <section className="bg-secondary py-20 md:py-28"><div className="container"><div className="mb-10 max-w-2xl"><p className="eyebrow mb-4">MORE THAN A RENTAL</p><h2 className="section-title">Made for the way you travel.</h2><p className="mt-4 leading-relaxed text-muted-foreground">Flexible options for work, celebrations, and adventures across Pakistan.</p></div><div className="grid gap-5 md:grid-cols-3">{services.map((service) => <Link href={service.href} key={service.title} className="group overflow-hidden rounded-2xl border border-border bg-card"><div className="relative h-56 overflow-hidden"><Image src={service.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="p-6"><h3 className="text-xl font-semibold">{service.title}</h3><p className="mt-3 min-h-12 leading-relaxed text-muted-foreground">{service.text}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Discover more <ArrowRight className="size-4" /></span></div></Link>)}</div></div></section>
}

export function HomeWhy() {
  return <section className="bg-background py-20 md:py-28"><div className="container grid gap-12 lg:grid-cols-2"><div><p className="eyebrow mb-4">THE KOHISTAN DIFFERENCE</p><h2 className="section-title max-w-lg">Your journey, in good hands.</h2><p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">For over a decade, Kohistan Traders has helped customers travel across Karachi, Lahore and Islamabad with a range of rental options.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-primary">Get to know us <ArrowRight className="size-4" /></Link></div><div className="grid gap-6 sm:grid-cols-2"><div className="rounded-2xl border border-border bg-card p-6"><ShieldCheck className="mb-5 size-7 text-primary" /><h3 className="text-lg font-semibold">A trusted partner</h3><p className="mt-2 leading-relaxed text-muted-foreground">Over a decade of car rental experience.</p></div><div className="rounded-2xl border border-border bg-card p-6"><CarFront className="mb-5 size-7 text-primary" /><h3 className="text-lg font-semibold">A versatile fleet</h3><p className="mt-2 leading-relaxed text-muted-foreground">From economy cars to premium vehicles.</p></div><div className="rounded-2xl border border-border bg-card p-6"><MapPin className="mb-5 size-7 text-primary" /><h3 className="text-lg font-semibold">Three major cities</h3><p className="mt-2 leading-relaxed text-muted-foreground">Serving Karachi, Lahore and Islamabad.</p></div><div className="rounded-2xl border border-border bg-card p-6"><MessageCircle className="mb-5 size-7 text-primary" /><h3 className="text-lg font-semibold">Here to help</h3><p className="mt-2 leading-relaxed text-muted-foreground">Get in touch for booking and assistance.</p></div></div></div></section>
}

export function HomeContact() {
  return <section className="bg-secondary py-20"><div className="container"><div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-border bg-background p-8 md:p-12 lg:flex-row lg:items-center"><div><p className="eyebrow mb-4">LET’S GET YOU MOVING</p><h2 className="section-title">Ready for the road ahead?</h2><p className="mt-4 text-muted-foreground">Contact our team for rates and availability.</p></div><div className="flex flex-wrap gap-3"><a href="tel:+923003712954" className="btn-secondary">Call Now</a><a href="https://wa.me/923003712954" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">WhatsApp Us <ArrowUpRight className="size-4" /></a></div></div></div></section>
}
