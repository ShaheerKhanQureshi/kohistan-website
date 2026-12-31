import Image from "next/image"

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string
  title: string
  lead: string
  image: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-30" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/80 to-background"
      />
      <div className="container relative">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
        {children}
      </div>
    </section>
  )
}
