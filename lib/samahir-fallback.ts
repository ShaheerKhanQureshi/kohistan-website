import { VEHICLES, vehiclesForGroup, type CategoryId, type Vehicle } from "@/lib/fleet"
import { TOURS, type Tour } from "@/lib/tours"
import { estimateTrip } from "@/lib/planner"
import { CONTACT, formatPKR } from "@/lib/site"

/**
 * Deterministic SAMAHIR replies built from the same catalogue the AI assistant uses.
 * Used only when the language model cannot be reached, so the widget still answers
 * accurately (and never invents a rental price).
 */

type Lang = "en" | "ur" | "rm"

type Facts = {
  lang: Lang
  text: string
  history: string
  destination: Tour | null
  vehicle: Vehicle | null
  people: number | null
  days: number | null
  budget: number | null
}

const L = (lang: Lang, en: string, ur: string, rm: string) => (lang === "ur" ? ur : lang === "rm" ? rm : en)

const TRANS_UR: Record<string, string> = {
  "Manual/Auto": "مینول/آٹو",
  Automatic: "آٹومیٹک",
  Auto: "آٹو",
  Manual: "مینول",
}
const FUEL_UR: Record<string, string> = { Petrol: "پٹرول", Diesel: "ڈیزل", "Diesel/Petrol": "ڈیزل/پٹرول" }

function hasUrduScript(text: string) {
  return /[\u0600-\u06FF]/.test(text)
}

function detectLang(text: string): Lang {
  if (hasUrduScript(text)) return "ur"
  if (
    /\b(kya|kia|ky|hai|hain|kaise|kaisay|kese|kitna|kitne|chahiye|chaiye|mujhe|mujhy|humein|humen|aap|ap|nahi|nhi|karo|karna|batao|bata|bataen|karwana|jana|jayenge|jayen|gari|gaari|kiraya|kraya|liye|acha|theek|salam|assalam|bhai|kaunsa|kaunsi|kitne ka|kitne ki|plan banao)\b/i.test(
      text,
    )
  )
    return "rm"
  return "en"
}

function toNumber(value: string) {
  const parsed = Number(value.replace(/,/g, ""))
  return Number.isFinite(parsed) ? parsed : null
}

function parsePeople(text: string) {
  const patterns = [
    /(\d+)\s*(?:people|persons?|pax|adults?|log|banday|bande|afrad|افراد|آدمی|لوگ)/i,
    /(?:family of|we are|we're|hum|group of|party of)\s*(\d+)/i,
    /(\d+)\s*(?:mem(?:ber)?s?|friends)/i,
  ]
  for (const pattern of patterns) {
    const match = text.match(pattern)
    if (match) return Math.min(30, Math.max(1, Number(match[1])))
  }
  if (/\b(couple|honeymoon|do log|dono|two of us)\b/i.test(text)) return 2
  return null
}

function parseDays(text: string) {
  const match = text.match(/(\d+)\s*(?:days?|din|dinon|nights?|raat|raatein|raaten|دن|راتیں|رات)/i)
  if (match) return Math.min(21, Math.max(1, Number(match[1])))
  if (/\b(one week|ek hafta|a week|1 week|hafta|ہفتہ)\b/i.test(text)) return 7
  if (/\b(weekend|sat sunday|do din)\b/i.test(text)) return 3
  return null
}

function parseBudget(text: string) {
  const clean = text.replace(/\s+/g, " ")
  const lakh = clean.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac|لاکھ)/i)
  if (lakh) return Math.round(Number(lakh[1]) * 100000)
  const thousand = clean.match(/(\d+(?:\.\d+)?)\s*(?:k\b|thousand|hazar|ہزار)/i)
  if (thousand) return Math.round(Number(thousand[1]) * 1000)
  const explicit = clean.match(/(?:pkr|rs\.?|rupees|budget(?: of)?|بجٹ|روپے)\s*[:\-]?\s*(\d[\d,]{2,})/i)
  if (explicit) return toNumber(explicit[1])
  const after = clean.match(/(\d[\d,]{4,})\s*(?:pkr|rs|rupees|budget|بجٹ|روپے)/i)
  if (after) return toNumber(after[1])
  return null
}

const TOUR_ALIASES: [string, string][] = [
  ["hunza", "hunza-valley"],
  ["ہنزہ", "hunza-valley"],
  ["skardu", "skardu"],
  ["سکردو", "skardu"],
  ["naran", "naran-kaghan"],
  ["kaghan", "naran-kaghan"],
  ["ناران", "naran-kaghan"],
  ["کاغان", "naran-kaghan"],
  ["swat", "swat-valley"],
  ["kalam", "swat-valley"],
  ["سوات", "swat-valley"],
  ["gilgit", "gilgit"],
  ["گلگت", "gilgit"],
  ["murree", "murree"],
  ["مری", "murree"],
  ["quetta", "quetta-ziarat"],
  ["ziarat", "quetta-ziarat"],
  ["کوئٹہ", "quetta-ziarat"],
  ["neelum", "kashmir-neelum"],
  ["kashmir", "kashmir-neelum"],
  ["کشمیر", "kashmir-neelum"],
  ["نیلم", "kashmir-neelum"],
  ["khunjerab", "khunjerab-pass"],
  ["خنجراب", "khunjerab-pass"],
  ["fairy meadows", "fairy-meadows"],
  ["فیری", "fairy-meadows"],
  ["chitral", "chitral-kalash"],
  ["kalash", "chitral-kalash"],
  ["چترال", "chitral-kalash"],
  ["کالاش", "chitral-kalash"],
  ["lahore", "lahore"],
  ["لاہور", "lahore"],
]

function longestFrom(lower: string, candidates: [string, string][]) {
  let best: { key: string; value: string } | null = null
  for (const [key, value] of candidates) {
    if (lower.includes(key) && (!best || key.length > best.key.length)) best = { key, value }
  }
  return best?.value ?? null
}

const VEHICLE_ALIASES: [string, string][] = VEHICLES.flatMap((vehicle) => {
  const words = vehicle.name.toLowerCase().split(/[ ,&]+/).filter(Boolean)
  const aliases: [string, string][] = [[vehicle.name.toLowerCase(), vehicle.slug]]
  const tail = words[words.length - 1]
  if (tail && tail.length > 3) aliases.push([tail, vehicle.slug])
  if (vehicle.slug === "toyota-revo") aliases.push(["revo", "toyota-revo"])
  if (vehicle.slug === "toyota-land-cruiser") aliases.push(["land cruiser", "toyota-land-cruiser"], ["landcruiser", "toyota-land-cruiser"])
  if (vehicle.slug === "honda-brv") aliases.push(["brv", "honda-brv"])
  if (vehicle.slug === "mercedes-c-e") aliases.push(["mercedes", "mercedes-c-e"])
  if (vehicle.slug === "audi-a3-a6") aliases.push(["audi", "audi-a3-a6"])
  return aliases
})

function parseFacts(messages: { role: string; text: string }[]): Facts {
  const userTexts = messages.filter((message) => message.role === "user").map((message) => message.text).slice(-8)
  const text = userTexts[userTexts.length - 1] ?? ""
  const history = userTexts.join(" \n ")
  const lower = history.toLowerCase()

  const tourSlug =
    TOURS.find((tour) => lower.includes(tour.name.toLowerCase()))?.slug ??
    TOURS.find((tour) => lower.includes(tour.nameUr))?.slug ??
    longestFrom(lower, TOUR_ALIASES)
  const vehicleSlug =
    VEHICLES.find((vehicle) => lower.includes(vehicle.name.toLowerCase()))?.slug ??
    longestFrom(lower, VEHICLE_ALIASES)

  return {
    lang: detectLang(text || history),
    text,
    history,
    destination: tourSlug ? (TOURS.find((tour) => tour.slug === tourSlug) ?? null) : null,
    vehicle: vehicleSlug ? (VEHICLES.find((vehicle) => vehicle.slug === vehicleSlug) ?? null) : null,
    people: parsePeople(lower),
    days: parseDays(lower),
    budget: parseBudget(history),
  }
}

function vehicleLine(vehicle: Vehicle, lang: Lang) {
  const parts = [
    L(lang, `${vehicle.seats} seats`, `${vehicle.seats} افراد`, `${vehicle.seats} seats`),
    lang === "ur" ? (TRANS_UR[vehicle.transmission] ?? vehicle.transmission) : vehicle.transmission,
    lang === "ur" ? (FUEL_UR[vehicle.fuel] ?? vehicle.fuel) : vehicle.fuel,
  ]
  if (vehicle.ac) parts.push(L(lang, "AC", "اے سی", "AC"))
  if (vehicle.fourByFour) parts.push("4x4")
  if (vehicle.driverIncluded) parts.push(L(lang, "driver included", "ڈرائیور شامل", "driver included"))
  if (vehicle.bodyType) parts.push(vehicle.bodyType)
  return `• ${vehicle.name} — ${parts.join(", ")}`
}

function isNorthern(tour: Tour) {
  return tour.region === "gilgit-baltistan" || tour.region === "kpk" || tour.region === "kashmir"
}

function recommendVehicles(travellers: number | null, northern: boolean, vehicle: Vehicle | null) {
  if (vehicle) return [vehicle]
  if (!travellers) return northern ? VEHICLES.filter((v) => v.fourByFour).slice(0, 2) : []
  if (travellers > 7) return vehiclesForGroup(travellers).sort((a, b) => a.seats - b.seats).slice(0, 2)
  const fits = vehiclesForGroup(travellers, northern && travellers > 4)
  const preferred: CategoryId[] = northern ? ["premium", "executive"] : ["mid-range", "executive"]
  const picks = preferred.flatMap((category) => fits.filter((v) => v.category === category).slice(0, 1))
  return picks.length > 0 ? picks : fits.slice(0, 2)
}

const RATE_NOTE = (lang: Lang) =>
  L(
    lang,
    "Rental rates are quoted by our team on request — we do not publish fixed rates, and I won't guess a price. Tell me your dates and I'll help you send an enquiry so the team confirms the exact rate and availability.",
    "کرایہ ہماری ٹیم درخواست پر بتاتی ہے — ہم مقررہ ریٹ شائع نہیں کرتے اور میں اندازے سے قیمت نہیں بتاؤں گی۔ اپنی تاریخیں بتائیں، میں آپ کی پوچھ گچھ بھیج دوں گی تاکہ ٹیم درست ریٹ اور دستیابی کی تصدیق کرے۔",
    "Rates hamari team request par quote karti hai — hum fixed rate publish nahi karte aur main andaze se price nahi bataungi. Apni dates bataen, main enquiry bhejne mein madad karungi taake team exact rate aur availability confirm kare.",
  )

const ENQUIRY_CTA = (lang: Lang) =>
  L(
    lang,
    'Tap "Start booking enquiry" below, or continue on WhatsApp at 0300-3712954.',
    'نیچے "بکنگ استفسار شروع کریں" دبائیں یا واٹس ایپ 0300-3712954 پر رابطہ کریں۔',
    'Neeche "Start booking enquiry" dabayen ya WhatsApp 0300-3712954 par rabta karein.',
  )

function greetingReply(facts: Facts) {
  return L(
    facts.lang,
    `Assalam-o-Alaikum! Welcome to Kohistan Traders. I'm Samahir, your travel and rental consultant. I can help you choose a vehicle, plan a northern trip or estimate trip costs.\n\nWhere are we heading?`,
    "السلام علیکم! کوہستان ٹریڈرز میں خوش آمدید۔ میں سمعیر ہوں، آپ کی سفری اور کرایہ مشیر۔ میں گاڑی کا انتخاب، شمالی علاقوں کا پلان یا سفر کے اخراجات کا اندازہ لگانے میں مدد کر سکتی ہوں۔\n\nہم کہاں جا رہے ہیں؟",
    "Assalam-o-Alaikum! Kohistan Traders mein khush aamdeed. Main Samahir hoon, aap ki travel aur rental consultant. Main gaari choose karne, northern trip plan karne ya trip ke costs estimate karne mein madad kar sakti hoon.\n\nHum kahan ja rahe hain?",
  )
}

function priceReply(facts: Facts) {
  const vehicleLineText = facts.vehicle ? `\n\n${vehicleLine(facts.vehicle, facts.lang)}` : ""
  return (
    L(
      facts.lang,
      `I can't quote a rental rate myself — Kohistan Traders does not publish vehicle rates, and our team confirms the exact rate and availability for your dates after checking the fleet. That keeps every quote accurate.`,
      "میں خود کرایے کا ریٹ نہیں بتا سکتی — کوہستان ٹریڈرز گاڑیوں کے ریٹ شائع نہیں کرتا اور ہماری ٹیم فلیٹ چیک کر کے آپ کی تاریخوں کے لیے درست ریٹ اور دستیابی کی تصدیق کرتی ہے۔ اسی سے ہر کوٹیشن درست رہتا ہے۔",
      "Main khud rental rate quote nahi kar sakti — Kohistan Traders vehicle rates publish nahi karta, hamari team fleet check kar ke aap ki dates ke liye exact rate aur availability confirm karti hai. Isi se har quote accurate rehta hai.",
    ) +
    vehicleLineText +
    "\n\n" +
    L(
      facts.lang,
      `What I can tell you:\n• Daily rentals have a minimum 10-hour period and are available with or without a driver.\n• Tell me the vehicle or category, number of days, city and dates — I'll pass those to the team for an exact quote.\n• For non-vehicle costs (stay, food, fuel, activities), the Trip Budget Planner gives a clearly labelled estimate; just tell me your destination, days, travellers and budget.`,
      "میں یہ بتا سکتی ہوں:\n• روزانہ کرایہ کم از کم 10 گھنٹے کا ہوتا ہے اور ڈرائیور کے ساتھ یا بغیر دستیاب ہے۔\n• گاڑی یا کیٹیگری، دنوں کی تعداد، شہر اور تاریخیں بتائیں — میں ٹیم کو بھیج دوں گی تاکہ درست کوٹیشن ملے۔\n• گاڑی کے علاوہ اخراجات (قیام، کھانا، ایندھن، سرگرمیاں) کے لیے ٹرپ بجٹ پلانر واضح طور پر تخمینی اندازہ دیتا ہے؛ منزل، دن، مسافر اور بجٹ بتائیں۔",
      "Main ye bata sakti hoon:\n• Daily rental minimum 10 ghante ka hota hai aur driver ke sath ya baghair available hai.\n• Vehicle ya category, days, city aur dates bataen — main team ko bhej dungi taake exact quote mile.\n• Gaari ke ilawa costs (stay, food, fuel, activities) ke liye Trip Budget Planner clearly labelled estimate deta hai; destination, days, travellers aur budget bataen.",
    ) +
    `\n\n${RATE_NOTE(facts.lang)}\n${ENQUIRY_CTA(facts.lang)}`
  )
}

function driverReply(facts: Facts) {
  return L(
    facts.lang,
    `Both options are available:\n• With a professional driver — experienced, vetted drivers with local route knowledge; no security deposit is required.\n• Self-drive — complete privacy and a flexible schedule; a valid driving licence and a security deposit are required.\n\nMany of our executive, premium, luxury and some MPV vehicles are listed with a driver included. Tell me how many people are travelling and where you're going, and I'll suggest the right vehicle.`,
    "دونوں اختیارات موجود ہیں:\n• پیشہ ور ڈرائیور کے ساتھ — تجربہ کار، تصدیق شدہ ڈرائیور جو راستوں سے واقف ہیں؛ سیکیورٹی ڈپازٹ کی ضرورت نہیں۔\n• سیلف ڈرائیو — مکمل رازداری اور لچکدار شیڈول؛ درست ڈرائیونگ لائسنس اور سیکیورٹی ڈپازٹ لازم ہے۔\n\nہماری ایگزیکٹو، پریمیم، لگژری اور کچھ MPV گاڑیاں ڈرائیور کے ساتھ درج ہیں۔ افراد کی تعداد اور منزل بتائیں، میں موزوں گاڑی تجویز کروں گی۔",
    "Dono options available hain:\n• Professional driver ke sath — experienced, vetted drivers jo routes jante hain; security deposit ki zaroorat nahi.\n• Self-drive — complete privacy aur flexible schedule; valid driving licence aur security deposit lazmi hai.\n\nHamari executive, premium, luxury aur kuch MPV vehicles driver ke sath listed hain. Bataen kitne log hain aur kahan ja rahe hain, main sahi gaari suggest karungi.",
  ) + `\n\n${RATE_NOTE(facts.lang)}`
}

function vehicleReply(facts: Facts) {
  const v = facts.vehicle!
  const notes: string[] = []
  if (v.fourByFour)
    notes.push(
      L(
        facts.lang,
        "4x4 capability makes it a strong choice for northern mountain roads.",
        "4x4 صلاحیت اسے شمالی علاقوں کی پہاڑی سڑکوں کے لیے بہترین بناتی ہے۔",
        "4x4 isay northern areas ki pahari sarkon ke liye behtareen banata hai.",
      ),
    )
  if (v.seats >= 7)
    notes.push(
      L(
        facts.lang,
        `With ${v.seats} seats it suits larger families and groups.`,
        `${v.seats} افراد کی گنجائش کے ساتھ یہ بڑے خاندان اور گروپ کے لیے موزوں ہے۔`,
        `${v.seats} seats ke sath ye bade family aur group ke liye munasib hai.`,
      ),
    )
  if (v.driverIncluded)
    notes.push(
      L(facts.lang, "A professional driver is included with this vehicle.", "اس گاڑی کے ساتھ پیشہ ور ڈرائیور شامل ہے۔", "Is gaari ke sath professional driver shamil hai."),
    )
  else
    notes.push(
      L(facts.lang, "It is available with or without a driver — tell us your preference when you enquire.", "یہ ڈرائیور کے ساتھ یا بغیر دستیاب ہے — پوچھ گچھ کے وقت اپنی ترجیح بتائیں۔", "Ye driver ke sath ya baghair available hai — enquiry ke waqt apni preference bataen."),
    )

  const body = L(
    facts.lang,
    `Here's the ${v.name} from our listed fleet:`,
    `ہمارے فلیٹ میں درج ${v.name} کی تفصیل:`,
    `Hamare fleet mein listed ${v.name} ki detail:`,
  )
  return `${body}\n${vehicleLine(v, facts.lang)}\n\n${notes.map((n) => `• ${n}`).join("\n")}\n\n${RATE_NOTE(facts.lang)}\n${ENQUIRY_CTA(facts.lang)}`
}

function fleetReply(facts: Facts) {
  const lower = facts.history.toLowerCase()
  const wantsVan = /\b(van|vans|hiace|coaster|voxy|serena|carnival|bus|group|groups|many people)\b/i.test(lower)
  const wantsSuv = /\b(suv|suvs|4x4|revo|prado|fortuner|land cruiser|northern|pahari)\b/i.test(lower)
  const wantsEconomy = /\b(economy|cheap|budget|sasta|sasti|alto|mira|wagon)\b/i.test(lower)
  const wantsLuxury = /\b(luxury|wedding|shaadi|shadi|mercedes|audi|bride|baraat)\b/i.test(lower)
  const wantsExecutive = /\b(executive|business|corolla|civic|sportage|brv|apv)\b/i.test(lower)
  const wantsMid = /\b(mid.?range|city|yaris|cultus|picanto|alsvin)\b/i.test(lower)
  const wantsFamily = /\bfamily|khanda?n|ghar walay\b/i.test(lower)

  const picks: Vehicle[][] = []
  if (wantsEconomy) picks.push(VEHICLES.filter((v) => v.category === "economy"))
  if (wantsMid) picks.push(VEHICLES.filter((v) => v.category === "mid-range"))
  if (wantsExecutive) picks.push(VEHICLES.filter((v) => v.category === "executive"))
  if (wantsSuv) picks.push(VEHICLES.filter((v) => v.category === "premium"))
  if (wantsLuxury) picks.push(VEHICLES.filter((v) => v.category === "luxury"))
  if (wantsVan) picks.push(VEHICLES.filter((v) => v.category === "vans"))
  if (wantsFamily && picks.length === 0)
    picks.push(VEHICLES.filter((v) => v.seats >= 5 && v.seats <= 7 && ["executive", "premium"].includes(v.category)).slice(0, 5))
  if (facts.people && facts.people >= 5 && picks.length === 0)
    picks.push(vehiclesForGroup(facts.people).sort((a, b) => a.seats - b.seats).slice(0, 4))

  if (picks.length === 0) {
    const summary = TOURS.length
      ? L(
          facts.lang,
          `Our listed fleet has ${VEHICLES.length} vehicles across six categories:`,
          `ہمارے فلیٹ میں چھ کیٹیگریز کی ${VEHICLES.length} گاڑیاں ہیں:`,
          `Hamare fleet mein 6 categories ki ${VEHICLES.length} gaariyan hain:`,
        )
      : ""
    return (
      `${summary}\n` +
      L(
        facts.lang,
        "• Economy — Suzuki Alto, Daihatsu Mira, Suzuki WagonR\n• Mid-Range — Suzuki Cultus, Kia Picanto, Honda City, Changan Alsvin, Toyota Yaris\n• Executive — Toyota Corolla, Honda BRV, Kia Sportage, Suzuki APV, Honda Civic\n• Premium & 4x4 — Toyota Revo, Fortuner, Prado, Land Cruiser\n• Luxury Wedding — Mercedes C & E Series, Audi A3–A6\n• Vans & Groups — Toyota Hiace (15), Coaster (30), Voxy (8), Nissan Serena (8), Kia Carnival (8)",
        "• اکانومی — سوزوکی آلٹو، دائیہاتسو میرا، سوزوکی ویگن آر\n• مڈ رینج — سوزوکی کلٹس، کیا پکانٹو، ہونڈا سٹی، چانگن السون، ٹویوٹا یارس\n• ایگزیکٹو — ٹویوٹا کرولا، ہونڈا BRV، کیا اسپورٹیج، سوزوکی APV، ہونڈا سوک\n• پریمیم اور 4x4 — ٹویوٹا ریوو، فارچیونر، پراڈو، لینڈ کروزر\n• لگژری شادی کی گاڑیاں — مرسڈیز C اور E سیریز، آڈی A3 تا A6\n• وینیں اور گروپس — ٹویوٹا ہایس (15)، کوسٹر (30)، ووکسی (8)، نسان سرینا (8)، کیا کارنیوال (8)",
        "• Economy — Suzuki Alto, Daihatsu Mira, Suzuki WagonR\n• Mid-Range — Suzuki Cultus, Kia Picanto, Honda City, Changan Alsvin, Toyota Yaris\n• Executive — Toyota Corolla, Honda BRV, Kia Sportage, Suzuki APV, Honda Civic\n• Premium & 4x4 — Toyota Revo, Fortuner, Prado, Land Cruiser\n• Luxury Wedding — Mercedes C & E Series, Audi A3–A6\n• Vans & Groups — Toyota Hiace (15), Coaster (30), Voxy (8), Nissan Serena (8), Kia Carnival (8)",
      ) +
      "\n\n" +
      L(
        facts.lang,
        "Tell me how many people are travelling and where you're going, and I'll narrow it down. You can also open the Fleet page to compare vehicles side by side.",
        "بتائیں کتنے افراد سفر کر رہے ہیں اور کہاں جا رہے ہیں، میں انتخاب آسان کر دوں گی۔ آپ فلیٹ صفحے پر گاڑیوں کا موازنہ بھی کر سکتے ہیں۔",
        "Bataen kitne log travel kar rahe hain aur kahan ja rahe hain, main choose karna asaan kar dungi. Aap Fleet page par vehicles compare bhi kar sakte hain.",
      ) +
      `\n\n${RATE_NOTE(facts.lang)}`
    )
  }

  const list = picks.flat().map((v) => vehicleLine(v, facts.lang)).join("\n")
  return (
    L(facts.lang, "Here are the matching vehicles from our listed fleet:", "ہمارے فلیٹ سے موزوں گاڑیاں:", "Hamare fleet se matching gaariyan:") +
    `\n${list}\n\n${RATE_NOTE(facts.lang)}\n${ENQUIRY_CTA(facts.lang)}`
  )
}

function tourListReply(facts: Facts) {
  const lines = TOURS.map((tour) => {
    const name = facts.lang === "ur" ? `${tour.nameUr}` : tour.name
    return `• ${name} — ${tour.days}`
  }).join("\n")
  return (
    L(
      facts.lang,
      "We plan trips to these destinations. Tell me which one interests you and how many days you have:",
      "ہم ان منزلوں کے سفر پلان کرتے ہیں۔ بتائیں کون سی منزل دلچسپ لگتی ہے اور کتنے دن ہیں:",
      "Hum in destinations ke trips plan karte hain. Bataen kaunsi destination pasand hai aur kitne days hain:",
    ) +
    `\n${lines}\n\n` +
    L(
      facts.lang,
      "Packages include a 4x4 SUV or van, experienced drivers & guides, hotel booking support, flexible itineraries, route planning and photography stops.",
      "پیکجز میں 4x4 گاڑی یا وین، تجربہ کار ڈرائیور اور گائیڈ، ہوٹل بکنگ میں مدد، لچکدار شیڈول، روٹ پلاننگ اور فوٹوگرافی اسٹاپس شامل ہیں۔",
      "Packages mein 4x4 SUV ya van, experienced drivers & guides, hotel booking support, flexible itinerary, route planning aur photography stops shamil hain.",
    )
  )
}

function tripReply(facts: Facts) {
  const lang = facts.lang
  if (!facts.destination) {
    return L(
      lang,
      "I'd love to help plan it. Which destination do you have in mind — Hunza, Skardu, Naran Kaghan, Swat, Murree, Kashmir or another? Also tell me how many days and how many people are travelling.",
      "میں خوشی سے پلان بناؤں گی۔ آپ کون سی منزل چاہتے ہیں — ہنزہ، سکردو، ناران کاغان، سوات، مری، کشمیر یا کوئی اور؟ ساتھ ہی دنوں کی تعداد اور افراد بھی بتائیں۔",
      "Main khushi se plan banaungi. Aap kaunsi destination chahte hain — Hunza, Skardu, Naran Kaghan, Swat, Murree, Kashmir ya koi aur? Sath hi days aur logon ki tadaad bhi bataen.",
    )
  }

  const tour = facts.destination
  const name = lang === "ur" ? tour.nameUr : tour.name
  const description = lang === "ur" ? tour.descriptionUr : tour.description
  const highlights = (lang === "ur" ? tour.highlightsUr : tour.highlights).map((item) => `• ${item}`).join("\n")
  const northern = isNorthern(tour)
  const picks = recommendVehicles(facts.people, northern, null)
  const vehicleText =
    picks.length > 0
      ? `\n\n${L(lang, "Suggested vehicle from our fleet:", "ہمارے فلیٹ سے تجویز کردہ گاڑی:", "Hamare fleet se suggested gaari:")}\n${picks
          .map((v) => vehicleLine(v, lang))
          .join("\n")}`
      : ""

  let estimateText = ""
  if (facts.days && facts.people) {
    const estimate = estimateTrip({
      tourSlug: tour.slug,
      nights: Math.max(1, facts.days - 1),
      travellers: facts.people,
      budget: facts.budget,
    })
    const low = estimate.totalLow.toLocaleString("en-PK")
    const high = estimate.totalHigh.toLocaleString("en-PK")
    estimateText =
      `\n\n` +
      L(
        lang,
        `Planning estimate for ${facts.days} days / ${Math.max(1, facts.days - 1)} nights, ${facts.people} travellers (stay, food, fuel and activities): roughly PKR ${low} – ${high}. These are planning estimates, not a Kohistan Traders quotation, and exclude vehicle rental.`,
        `${facts.days} دن / ${Math.max(1, facts.days - 1)} راتیں، ${facts.people} مسافروں کے لیے تخمینی اندازہ (رہائش، کھانا، ایندھن، سرگرمیاں): تقریباً ${low} – ${high} روپے۔ یہ صرف تخمینی اندازے ہیں، کوہستان ٹریڈرز کا کوٹیشن نہیں، اور گاڑی کے کرائے کے علاوہ ہیں۔`,
        `${facts.days} din / ${Math.max(1, facts.days - 1)} nights, ${facts.people} travellers ke liye planning estimate (stay, food, fuel, activities): taqreeban PKR ${low} – ${high}. Ye planning estimates hain, Kohistan Traders ka quotation nahi, aur gaari ke kiraye ke ilawa hain.`,
      )
    if (facts.budget && estimate.withinBudget === false) {
      if (estimate.alternatives.length > 0) {
        const alt = estimate.alternatives
          .map((a) => `• ${a.tourName} — ${a.nights} nights, from ${formatPKR(a.totalLow)}`)
          .join("\n")
        estimateText +=
          `\n\n` +
          L(
            lang,
            `That is above your budget of PKR ${facts.budget.toLocaleString("en-PK")}. Practical alternatives:`,
            `یہ آپ کے ${facts.budget.toLocaleString("en-PK")} روپے کے بجٹ سے زیادہ ہے۔ عملی متبادل:`,
            `Ye aap ke PKR ${facts.budget.toLocaleString("en-PK")} budget se zyada hai. Practical alternatives:`,
          ) +
          `\n${alt}`
      } else {
        estimateText +=
          `\n\n` +
          L(
            lang,
            `That is above your budget of PKR ${facts.budget.toLocaleString("en-PK")}. Try fewer days or travellers, or choose an easier-to-reach destination such as Murree — and our team can suggest a plan that fits.`,
            `یہ آپ کے ${facts.budget.toLocaleString("en-PK")} روپے کے بجٹ سے زیادہ ہے۔ دن یا مسافر کم کریں، یا مری جیسی قریب کی منزل چنیں — ہماری ٹیم بھی بجٹ کے مطابق پلان تجویز کر سکتی ہے۔`,
            `Ye aap ke PKR ${facts.budget.toLocaleString("en-PK")} budget se zyada hai. Days ya travellers kam karein, ya Murree jaisi qareeb destination chunen — hamari team bhi budget ke mutabiq plan suggest kar sakti hai.`,
          )
      }
    }
  } else {
    estimateText =
      `\n\n` +
      L(
        lang,
        "Tell me how many people are travelling and how many days you have, and I can give you a planning estimate for stay, food, fuel and activities (vehicle rental stays separate).",
        "بتائیں کتنے افراد اور کتنے دن ہیں، میں رہائش، کھانے، ایندھن اور سرگرمیوں کا تخمینی اندازہ دے دوں گی (گاڑی کا کرایہ الگ رہے گا)۔",
        "Bataen kitne log aur kitne days hain, main stay, food, fuel aur activities ka planning estimate de dungi (gaari ka kiraya alag rahega).",
      )
  }

  return (
    L(
      lang,
      `${name} is a wonderful choice. ${description}`,
      `${name} ایک بہترین انتخاب ہے۔ ${description}`,
      `${name} bohat acha choice hai. ${description}`,
    ) +
    `\n\n${L(lang, "Trip highlights:", "سفر کی خاص باتیں:", "Trip highlights:")}\n${highlights}` +
    vehicleText +
    estimateText +
    `\n\n${RATE_NOTE(lang)}\n${ENQUIRY_CTA(lang)}`
  )
}

function contactReply(facts: Facts) {
  return L(
    facts.lang,
    `You can reach Kohistan Traders any time — we're available 24/7:\n• Phone & WhatsApp: 0300-3712954\n• Email: ${CONTACT.email}\n• Cities: Karachi, Lahore and Islamabad\n\nTo book: share your name, contact number, destination, travel & return dates, passengers, preferred vehicle and driver requirement — tap "Start booking enquiry" below, or message us on WhatsApp. Our team confirms rates and availability; a booking is only confirmed after the team confirms it.`,
    `آپ کسی بھی وقت کوہستان ٹریڈرز سے رابطہ کر سکتے ہیں — ہم 24/7 دستیاب ہیں:\n• فون اور واٹس ایپ: 0300-3712954\n• ای میل: ${CONTACT.email}\n• شہر: کراچی، لاہور اور اسلام آباد\n\nبکنگ کے لیے: اپنا نام، رابطہ نمبر، منزل، سفر اور واپسی کی تاریخیں، مسافر، پسندیدہ گاڑی اور ڈرائیور کی ضرورت بتائیں — نیچے \"بکنگ استفسار شروع کریں\" دبائیں یا واٹس ایپ کریں۔ کرایہ اور دستیابی ہماری ٹیم کی تصدیق کے بعد حتمی ہوتے ہیں۔`,
    `Aap kisi bhi waqt Kohistan Traders se rabta kar sakte hain — hum 24/7 available hain:\n• Phone & WhatsApp: 0300-3712954\n• Email: ${CONTACT.email}\n• Cities: Karachi, Lahore aur Islamabad\n\nBooking ke liye: apna naam, contact number, destination, travel aur return dates, passengers, preferred vehicle aur driver ki zaroorat bataen — neeche "Start booking enquiry" dabayen ya WhatsApp karein. Rates aur availability team confirm karti hai; booking sirf team ki confirmation ke baad confirm hoti hai.`,
  )
}

function weatherReply(facts: Facts) {
  const place = facts.destination ? (facts.lang === "ur" ? facts.destination.nameUr : facts.destination.name) : null
  return L(
    facts.lang,
    `I can't pull live weather or road-condition data right now, so I won't guess.${place ? ` For ${place}, ` : " For northern areas, "}conditions change quickly — check the forecast before leaving and confirm road status (for example Babusar Top and Khunjerab Pass) with our team at 0300-3712954 on the day of travel. Summer (May–September) is generally the main season for high mountain routes, and our team will advise on current conditions when you enquire.`,
    `اس وقت میں موسم یا سڑکوں کی تازہ معلومات حاصل نہیں کر سکتی، اس لیے اندازہ نہیں لگاؤں گی۔${place ? ` ${place} کے لیے ` : " شمالی علاقوں کے لیے "}حالات تیزی سے بدلتے ہیں — روانگی سے پہلے پیش گوئی دیکھیں اور سفر کے دن (مثلاً بابوسر ٹاپ اور خنجراب پاس) سڑک کی صورتحال ہماری ٹیم 0300-3712954 سے تصدیق کریں۔ بلند پہاڑی راستوں کا عام سیزن گرمیوں (مئی تا ستمبر) ہے اور پوچھ گچھ پر ٹیم موجودہ حالات بتائے گی۔`,
    `Abhi main live weather ya road condition ka data nahi le sakti, is liye andaza nahi lagaungi.${place ? ` ${place} ke liye ` : " Northern areas ke liye "}conditions jaldi badalti hain — nikalne se pehle forecast dekhein aur travel ke din (jaise Babusar Top aur Khunjerab Pass) road status hamari team 0300-3712954 se confirm karein. Summer (May–September) high mountain routes ka main season hota hai aur enquiry par team current conditions batayegi.`,
  )
}

function defaultReply(facts: Facts) {
  return L(
    facts.lang,
    `I'm Samahir, the travel and rental consultant at Kohistan Traders. I can help with:\n• Choosing a vehicle from our 24-vehicle fleet\n• Planning a trip to Hunza, Skardu, Naran, Swat, Kashmir and more\n• A planning estimate for stay, food, fuel and activities (vehicle rental is always quoted by our team)\n• Sending a booking enquiry to our team\n\nWhat would you like to start with — a vehicle, a destination, or your budget?`,
    "میں سمعیر ہوں، کوہستان ٹریڈرز کی سفری اور کرایہ مشیر۔ میں ان میں مدد کر سکتی ہوں:\n• ہمارے 24 گاڑیوں کے فلیٹ سے گاڑی کا انتخاب\n• ہنزہ، سکردو، ناران، سوات، کشمیر وغیرہ کا سفر پلان کرنا\n• رہائش، کھانے، ایندھن اور سرگرمیوں کا تخمینی اندازہ (گاڑی کا کرایہ ہمیشہ ہماری ٹیم بتاتی ہے)\n• ہماری ٹیم کو بکنگ استفسار بھیجنا\n\nآپ کہاں سے شروع کرنا چاہیں گے — گاڑی، منزل یا اپنا بجٹ؟",
    "Main Samahir hoon, Kohistan Traders ki travel aur rental consultant. Main in mein madad kar sakti hoon:\n• Hamare 24-vehicle fleet se gaari choose karna\n• Hunza, Skardu, Naran, Swat, Kashmir waghera ka trip plan karna\n• Stay, food, fuel aur activities ka planning estimate (gaari ka kiraya hamesha hamari team quote karti hai)\n• Hamari team ko booking enquiry bhejna\n\nAap kahan se shuru karna chahen ge — gaari, destination ya apna budget?",
  )
}

export function buildFallbackReply(messages: { role: string; text: string }[]): string {
  const facts = parseFacts(messages)
  const last = facts.text.trim()

  const isGreetingOnly =
    last.length < 48 &&
    /^(hi+|hello+|hey+|salam+|salaam+|assalam[ou\s-]*alaikum*|aoa|assalamualaikum|how are you\??|kaise ho\??|kese ho\??|السلام علیکم|سلام|وعلیکم السلام)[\s!.?]*$/i.test(
      last,
    )
  if (isGreetingOnly || /how are you|kaise ho|kese ho|کیسے ہو/.test(last)) return greetingReply(facts)

  const isTripIntent = /\b(trip|tour|plan|visit|travel|vacation|holiday|itinerary|ghumna|ghoomne|jana|jayen|jaana|safar|بک|پلان|سفر|سیاحت|منزل)\b|سفر|پلان|گھومنے/i.test(last)
  if (facts.destination && (isTripIntent || facts.days || facts.people || facts.budget)) return tripReply(facts)
  if (facts.budget || (isTripIntent && !facts.vehicle)) return tripReply(facts)

  const isPrice = /\b(price|prices|rate|rates|cost|costs|quote|quotation|rent|rental|charges|fee|kiraya|kiraye|kraya|kitna|kitne|kitne ka|kitne ki|paisa|rupees|pkr)\b|قیمت|کرایہ|کتنا|کتنے|خرچ|ریٹ/i.test(last)
  if (isPrice) return priceReply(facts)

  if (/\b(driver|drivers|chauffeur|self.?drive|bina driver|with driver|without driver)\b|ڈرائیور/i.test(last)) return driverReply(facts)

  if (facts.vehicle) return vehicleReply(facts)

  const isFleet =
    /\b(car|cars|vehicle|vehicles|fleet|suv|suvs|4x4|van|vans|hiace|coaster|economy|cheap|cheapest|budget car|family|seater|seats|available|options|gaari|gari|gaariyan|carain|گاڑی|گاڑیاں|وین)\b|گاڑی|فلیٹ/i.test(
      last,
    )
  if (isFleet) return fleetReply(facts)

  if (/\b(tour|tours|destination|destinations|where (can|should) i|places to visit|northern areas|north)\b|ٹور|منزل|شمالی/i.test(last))
    return tourListReply(facts)

  if (/\b(contact|phone|call|whatsapp|email|office|address|locations?|kahan|kahan ho|number)\b|رابطہ|فون|ای میل|پتہ|نمبر/i.test(last))
    return contactReply(facts)

  if (/\b(weather|temperature|forecast|rain|snow|road condition|road status|closed|open|barish|baraf|mausam|sard)\b|موسم|بارش|برف|سڑک/i.test(last))
    return weatherReply(facts)

  if (/\b(book|booking|reserve|reservation|how do i (book|rent)|confirm)\b|بک/i.test(last)) return contactReply(facts)

  return defaultReply(facts)
}
