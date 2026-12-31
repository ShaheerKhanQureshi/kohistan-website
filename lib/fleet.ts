export type CategoryId = "economy" | "mid-range" | "executive" | "premium" | "luxury" | "vans"

export type Vehicle = {
  slug: string
  name: string
  category: CategoryId
  image: string
  transmission: string
  fuel: string
  seats: number
  ac?: boolean
  fourByFour?: boolean
  driverIncluded?: boolean
  bodyType?: string
  /** Daily rental rate in PKR. Kohistan Traders quotes rates on request, so this stays null until a rate is officially published. */
  dailyRate: number | null
}

export const CATEGORIES: {
  id: CategoryId
  label: string
  labelUr: string
  blurb: string
  blurbUr: string
  image: string
}[] = [
  {
    id: "economy",
    label: "Economy",
    labelUr: "اکانومی",
    blurb: "Suzuki Alto, Daihatsu Mira, WagonR",
    blurbUr: "سوزوکی آلٹو، دائیہاتسو میرا، ویگن آر",
    image: "/images/cars/economy-cars.jpg",
  },
  {
    id: "mid-range",
    label: "Mid-Range",
    labelUr: "مڈ رینج",
    blurb: "Suzuki Cultus, Honda City, Toyota Yaris",
    blurbUr: "سوزوکی کلٹس، ہونڈا سٹی، ٹویوٹا یارس",
    image: "/images/cars/mid-range-cars.jpg",
  },
  {
    id: "executive",
    label: "Executive",
    labelUr: "ایگزیکٹو",
    blurb: "Toyota Corolla, Honda Civic and more",
    blurbUr: "ٹویوٹا کرولا، ہونڈا سوک اور دیگر",
    image: "/images/cars/executive-cars.jpg",
  },
  {
    id: "premium",
    label: "Premium & 4x4",
    labelUr: "پریمیم اور 4x4",
    blurb: "Toyota Revo, Prado, Fortuner",
    blurbUr: "ٹویوٹا ریوو، پراڈو، فارچیونر",
    image: "/images/cars/premium-cars.jpg",
  },
  {
    id: "luxury",
    label: "Luxury Wedding",
    labelUr: "لگژری شادی کی گاڑیاں",
    blurb: "Mercedes C & E Series, Audi A3–A6",
    blurbUr: "مرسڈیز سی اور ای سیریز، آڈی A3 تا A6",
    image: "/images/cars/mercedes-c-class.jpg",
  },
  {
    id: "vans",
    label: "Vans & Groups",
    labelUr: "وینیں اور گروپس",
    blurb: "Hiace, Coaster, Voxy, Serena, Carnival",
    blurbUr: "ہایس، کوسٹر، ووکسی، سرینا، کارنیوال",
    image: "/images/cars/toyota-hiace.jpg",
  },
]

export const VEHICLES: Vehicle[] = [
  { slug: "suzuki-alto", name: "Suzuki Alto", category: "economy", image: "/images/cars/suzuki-alto.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 4, ac: true, dailyRate: null },
  { slug: "daihatsu-mira", name: "Daihatsu Mira", category: "economy", image: "/images/cars/daihatsu-mira.png", transmission: "Automatic", fuel: "Petrol", seats: 4, ac: true, dailyRate: null },
  { slug: "suzuki-wagonr", name: "Suzuki WagonR", category: "economy", image: "/images/cars/suzuki-wagonr.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },

  { slug: "suzuki-cultus", name: "Suzuki Cultus", category: "mid-range", image: "/images/cars/suzuki-cultus.png", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },
  { slug: "kia-picanto", name: "Kia Picanto", category: "mid-range", image: "/images/cars/kia-picanto.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },
  { slug: "honda-city", name: "Honda City", category: "mid-range", image: "/images/cars/honda-city.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },
  { slug: "changan-alsvin", name: "Changan Alsvin", category: "mid-range", image: "/images/cars/changan-alsvin.jpg", transmission: "Automatic", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },
  { slug: "toyota-yaris", name: "Toyota Yaris", category: "mid-range", image: "/images/cars/toyota-yaris.png", transmission: "Automatic", fuel: "Petrol", seats: 5, ac: true, dailyRate: null },

  { slug: "toyota-corolla", name: "Toyota Corolla", category: "executive", image: "/images/cars/toyota-corolla.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, driverIncluded: true, dailyRate: null },
  { slug: "honda-brv", name: "Honda BRV", category: "executive", image: "/images/cars/honda-brv.png", transmission: "Manual/Auto", fuel: "Petrol", seats: 7, ac: true, driverIncluded: true, dailyRate: null },
  { slug: "kia-sportage", name: "Kia Sportage", category: "executive", image: "/images/cars/kia-sportage.jpg", transmission: "Auto", fuel: "Petrol", seats: 5, ac: true, driverIncluded: true, dailyRate: null },
  { slug: "suzuki-apv", name: "Suzuki APV", category: "executive", image: "/images/cars/suzuki-apv.jpg", transmission: "Auto", fuel: "Petrol", seats: 7, ac: true, driverIncluded: true, dailyRate: null },
  { slug: "honda-civic", name: "Honda Civic", category: "executive", image: "/images/cars/honda-civic.jpg", transmission: "Manual/Auto", fuel: "Petrol", seats: 5, ac: true, driverIncluded: true, dailyRate: null },

  { slug: "toyota-revo", name: "Toyota Revo", category: "premium", image: "/images/cars/toyota-revo.jpg", transmission: "Manual/Auto", fuel: "Diesel", seats: 7, fourByFour: true, driverIncluded: true, dailyRate: null },
  { slug: "toyota-fortuner", name: "Toyota Fortuner", category: "premium", image: "/images/cars/toyota-fortuner.jpg", transmission: "Auto", fuel: "Diesel/Petrol", seats: 7, fourByFour: true, driverIncluded: true, dailyRate: null },
  { slug: "toyota-prado", name: "Toyota Prado", category: "premium", image: "/images/cars/toyota-prado.jpg", transmission: "Automatic", fuel: "Diesel/Petrol", seats: 7, fourByFour: true, driverIncluded: true, dailyRate: null },
  { slug: "toyota-land-cruiser", name: "Toyota Land Cruiser", category: "premium", image: "/images/cars/toyota-landcruiser.jpg", transmission: "Automatic", fuel: "Diesel/Petrol", seats: 7, fourByFour: true, driverIncluded: true, dailyRate: null },

  { slug: "mercedes-c-e", name: "Mercedes C & E Series", category: "luxury", image: "/images/cars/mercedes-c-class.jpg", transmission: "Automatic", fuel: "Petrol", seats: 5, driverIncluded: true, dailyRate: null },
  { slug: "audi-a3-a6", name: "Audi A3, A4, A5, A6", category: "luxury", image: "/images/cars/audi-a4.jpg", transmission: "Automatic", fuel: "Petrol", seats: 5, driverIncluded: true, dailyRate: null },

  { slug: "toyota-hiace", name: "Toyota Hiace", category: "vans", image: "/images/cars/toyota-hiace.jpg", transmission: "Manual", fuel: "Diesel", seats: 15, ac: true, bodyType: "Van", dailyRate: null },
  { slug: "toyota-coaster", name: "Toyota Coaster", category: "vans", image: "/images/cars/toyota-coaster.jpg", transmission: "Manual", fuel: "Diesel", seats: 30, ac: true, bodyType: "Bus", dailyRate: null },
  { slug: "toyota-voxy", name: "Toyota Voxy", category: "vans", image: "/images/cars/toyota-voxy.jpg", transmission: "Automatic", fuel: "Petrol", seats: 8, ac: true, bodyType: "MPV", dailyRate: null },
  { slug: "nissan-serena", name: "Nissan Serena", category: "vans", image: "/images/cars/nissan-serena.jpeg", transmission: "Automatic", fuel: "Petrol", seats: 8, ac: true, driverIncluded: true, bodyType: "MPV", dailyRate: null },
  { slug: "kia-carnival", name: "Kia Carnival", category: "vans", image: "/images/cars/kia-carnival.jpg", transmission: "Automatic", fuel: "Petrol", seats: 8, ac: true, driverIncluded: true, bodyType: "MPV", dailyRate: null },
]

export function getVehicle(slug: string) {
  return VEHICLES.find((vehicle) => vehicle.slug === slug)
}

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((category) => category.id === id)!
}

export function vehiclesByCategory(id: CategoryId) {
  return VEHICLES.filter((vehicle) => vehicle.category === id)
}

/** Sum of documented 4x4 and seating requirements for trip recommendations. */
export function vehiclesForGroup(travellers: number, needsFourByFour = false) {
  return VEHICLES.filter(
    (vehicle) => vehicle.seats >= travellers && (!needsFourByFour || vehicle.fourByFour),
  )
}
