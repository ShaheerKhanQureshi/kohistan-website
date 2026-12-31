export const CONTACT = {
  phoneDisplay: "0300-3712954",
  phoneHref: "tel:+923003712954",
  whatsappNumber: "923003712954",
  email: "qshaheerkhan@gmail.com",
  cities: ["Karachi", "Lahore", "Islamabad"] as const,
} as const

export const TEAM = [
  {
    name: "Sheraz Khan Qureshi",
    role: "Founder & Owner",
    whatsapp: "923003712954",
    phoneDisplay: "0300-3712954",
    image: "/images/team/sheraz-khan.jpg",
  },
  {
    name: "Shaheer Khan Qureshi",
    role: "Managing Director",
    whatsapp: "923432603163",
    phoneDisplay: "0343-2603163",
    image: "/images/team/shaheer-khan.jpg",
  },
  {
    name: "Shahmeer Khan Qureshi",
    role: "Head of Operations",
    whatsapp: "923150029547",
    phoneDisplay: "0315-0029547",
    image: "/images/team/shahmeer-khan.jpg",
  },
] as const

export const WHATSAPP_BASE = `https://wa.me/${CONTACT.whatsappNumber}`

export function whatsappUrl(message?: string) {
  return message ? `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}` : WHATSAPP_BASE
}

export function formatPKR(amount: number) {
  return `PKR ${Math.round(amount).toLocaleString("en-PK")}`
}
