export type Region = "gilgit-baltistan" | "kpk" | "kashmir" | "punjab" | "balochistan"

export type Tour = {
  slug: string
  name: string
  nameUr: string
  region: Region
  days: string
  description: string
  descriptionUr: string
  highlights: string[]
  highlightsUr: string[]
  image: string
  /** Planning-model inputs, used only for clearly labelled trip budget estimates. */
  planner: {
    roadKmRoundTrip: number
    stayPerRoomNight: number
    foodPerPersonDay: number
    activitiesPerPerson: number
    lat: number
    lon: number
  }
}

export const REGIONS: { id: Region; label: string; labelUr: string }[] = [
  { id: "gilgit-baltistan", label: "Gilgit-Baltistan", labelUr: "گلگت بلتستان" },
  { id: "kpk", label: "Khyber Pakhtunkhwa", labelUr: "خیبر پختونخوا" },
  { id: "kashmir", label: "Kashmir", labelUr: "کشمیر" },
  { id: "punjab", label: "Punjab", labelUr: "پنجاب" },
  { id: "balochistan", label: "Balochistan", labelUr: "بلوچستان" },
]

export const TOURS: Tour[] = [
  {
    slug: "hunza-valley",
    name: "Hunza Valley",
    nameUr: "ہنزہ ویلی",
    region: "gilgit-baltistan",
    days: "5-7 Days",
    description:
      "Experience the majestic beauty of Hunza Valley with its stunning mountain views, ancient forts, and friendly locals.",
    descriptionUr:
      "ہنزہ ویلی کی شاندار خوبصورتی، پہاڑوں کے دلکش نظاروں، قدیم قلعوں اور مہمان نواز لوگوں کا تجربہ کریں۔",
    highlights: ["Karimabad, Altit Fort, Baltit Fort", "Rakaposhi & Ultar Sar Views", "Perfect for Photography"],
    highlightsUr: ["کریم آباد، آلتیٹ فورٹ، بلتیت فورٹ", "راکاپوشی اور الٹار سار کے نظارے", "فوٹوگرافی کے لیے بہترین"],
    image: "/images/tours/hunza-valley.jpg",
    planner: { roadKmRoundTrip: 1180, stayPerRoomNight: 12000, foodPerPersonDay: 2500, activitiesPerPerson: 6000, lat: 36.3167, lon: 74.65 },
  },
  {
    slug: "skardu",
    name: "Skardu",
    nameUr: "سکردو",
    region: "gilgit-baltistan",
    days: "6-8 Days",
    description:
      "Gateway to K2 and home to pristine lakes, dramatic landscapes, and adventure opportunities.",
    descriptionUr: "کے ٹو کا دروازہ، خوبصورت جھیلوں، شاندار مناظر اور ایڈونچر کے مواقع کا گھر۔",
    highlights: ["Shangrila Resort, Satpara Lake", "Deosai Plains, Sheosar Lake", "K2 Base Camp Access"],
    highlightsUr: ["شنگریلا ریزورٹ، سدپارہ جھیل", "دیوسائی میدان، شیو سر جھیل", "کے ٹو بیس کیمپ تک رسائی"],
    image: "/images/tours/skardu.jpg",
    planner: { roadKmRoundTrip: 1630, stayPerRoomNight: 12000, foodPerPersonDay: 2500, activitiesPerPerson: 8000, lat: 35.2971, lon: 75.6333 },
  },
  {
    slug: "naran-kaghan",
    name: "Naran Kaghan",
    nameUr: "ناران کاغان",
    region: "kpk",
    days: "3-5 Days",
    description: "Lush green valleys, crystal clear lakes, and scenic mountain roads perfect for family trips.",
    descriptionUr: "سرسبز وادیاں، شفاف جھیلیں اور خوبصورت پہاڑی سڑکیں، خاندانی سفر کے لیے بہترین۔",
    highlights: ["Saif-ul-Malook Lake, Babusar Top", "Malka Parbat Views", "Family Friendly"],
    highlightsUr: ["جھیل سیف الملوک، بابوسر ٹاپ", "ملکہ پربت کے نظارے", "خاندان کے لیے موزوں"],
    image: "/images/tours/naran-kaghan.jpg",
    planner: { roadKmRoundTrip: 560, stayPerRoomNight: 9000, foodPerPersonDay: 2200, activitiesPerPerson: 3500, lat: 34.9039, lon: 73.6522 },
  },
  {
    slug: "swat-valley",
    name: "Swat Valley",
    nameUr: "سوات ویلی",
    region: "kpk",
    days: "4-6 Days",
    description: "Known as the \"Switzerland of Pakistan\" with its green meadows, rivers, and historical sites.",
    descriptionUr: "سبزہ زاروں، دریاؤں اور تاریخی مقامات کے باعث پاکستان کا سوئٹزرلینڈ کہلانے والی وادی۔",
    highlights: ["Kalam, Mahodand Lake, Ushu Forest", "Malam Jabba Ski Resort", "Buddhist Heritage Sites"],
    highlightsUr: ["کالام، مہوڈنڈ جھیل، اوشو فارسٹ", "مالم جبہ سکی ریزورٹ", "بدھ مت کے تاریخی مقامات"],
    image: "/images/tours/swat-valley.jpg",
    planner: { roadKmRoundTrip: 660, stayPerRoomNight: 9500, foodPerPersonDay: 2200, activitiesPerPerson: 4000, lat: 35.5007, lon: 72.5797 },
  },
  {
    slug: "gilgit",
    name: "Gilgit",
    nameUr: "گلگت",
    region: "gilgit-baltistan",
    days: "5-7 Days",
    description: "The heart of northern Pakistan, offering access to multiple valleys and mountain ranges.",
    descriptionUr: "شمالی پاکستان کا دل، جہاں سے کئی وادیوں اور پہاڑی سلسلوں تک رسائی ممکن ہے۔",
    highlights: ["Fairy Meadows, Naltar Valley", "Nanga Parbat Base Camp", "Cultural Diversity"],
    highlightsUr: ["فیری میڈوز، نلتر ویلی", "نانگا پربت بیس کیمپ", "ثقافتی تنوع"],
    image: "/images/tours/gilgit.jpg",
    planner: { roadKmRoundTrip: 1200, stayPerRoomNight: 10000, foodPerPersonDay: 2400, activitiesPerPerson: 6500, lat: 35.9208, lon: 74.3083 },
  },
  {
    slug: "murree",
    name: "Murree",
    nameUr: "مری",
    region: "punjab",
    days: "2-3 Days",
    description: "A classic hill station perfect for weekend getaways and family vacations.",
    descriptionUr: "ویک اینڈ اور خاندانی تعطیلات کے لیے ایک کلاسک پہاڑی مقام۔",
    highlights: ["Mall Road, Patriata Chair Lift", "Pindi Point, Kashmir Point", "Easy Access from Islamabad"],
    highlightsUr: ["مال روڈ، پتریاتہ چیئر لفٹ", "پنڈی پوائنٹ، کشمیر پوائنٹ", "اسلام آباد سے آسان رسائی"],
    image: "/images/tours/murree.jpg",
    planner: { roadKmRoundTrip: 130, stayPerRoomNight: 8000, foodPerPersonDay: 3000, activitiesPerPerson: 2500, lat: 33.9049, lon: 73.3911 },
  },
  {
    slug: "quetta-ziarat",
    name: "Quetta & Ziarat",
    nameUr: "کوئٹہ و زیارت",
    region: "balochistan",
    days: "3-4 Days",
    description: "Discover the unique culture, Juniper forests, and historic beauty of Balochistan.",
    descriptionUr: "بلوچستان کی منفرد ثقافت، جونیپر جنگلات اور تاریخی خوبصورتی دریافت کریں۔",
    highlights: ["Hanna Lake, Ziarat Residency", "Juniper Forest, Sandeman Tangi", "Cultural Food & Heritage"],
    highlightsUr: ["ہنا جھیل، زیارت ریزیڈنسی", "جونیپر فارسٹ، سینڈیمن تنگی", "ثقافتی کھانے اور ورثہ"],
    image: "/images/tours/quetta.jpg",
    planner: { roadKmRoundTrip: 1900, stayPerRoomNight: 9000, foodPerPersonDay: 2200, activitiesPerPerson: 3500, lat: 30.1798, lon: 66.975 },
  },
  {
    slug: "kashmir-neelum",
    name: "Kashmir & Neelum Valley",
    nameUr: "کشمیر و نیلم ویلی",
    region: "kashmir",
    days: "4-5 Days",
    description: "A lush paradise with stunning rivers, valleys, and scenic villages.",
    descriptionUr: "خوبصورت دریاؤں، وادیوں اور دلکش گاؤں کا سرسبز جنت نما خطہ۔",
    highlights: ["Keran, Sharda, Kel", "Ratti Gali Lake, Arang Kel", "River View Stays"],
    highlightsUr: ["کیرن، شردا، کیل", "رتی گلی جھیل، ارنگ کیل", "دریا کے کنارے قیام"],
    image: "/images/tours/kashmir.jpg",
    planner: { roadKmRoundTrip: 620, stayPerRoomNight: 10000, foodPerPersonDay: 2300, activitiesPerPerson: 4500, lat: 34.655, lon: 74.05 },
  },
  {
    slug: "khunjerab-pass",
    name: "Khunjerab Pass",
    nameUr: "خنجراب پاس",
    region: "gilgit-baltistan",
    days: "5-6 Days",
    description: "A high-mountain gateway on the China-Pakistan border with breathtaking views.",
    descriptionUr: "پاک چین سرحد پر واقع بلند پہاڑی دروازہ، جہاں سے دلکش نظارے نظر آتے ہیں۔",
    highlights: ["Sost, Khunjerab National Park", "Pak-China Border, Snow-Capped Peaks", "Scenic Drive via Karakoram Highway"],
    highlightsUr: ["سوست، خنجراب نیشنل پارک", "پاک چین سرحد، برف پوش چوٹیاں", "قراقرم ہائی وے پر خوبصورت سفر"],
    image: "/images/tours/khunjerab.jpg",
    planner: { roadKmRoundTrip: 1600, stayPerRoomNight: 12000, foodPerPersonDay: 2500, activitiesPerPerson: 6500, lat: 36.85, lon: 75.4167 },
  },
  {
    slug: "fairy-meadows",
    name: "Fairy Meadows",
    nameUr: "فیری میڈوز",
    region: "gilgit-baltistan",
    days: "4-6 Days",
    description: "A magical alpine meadow offering the best views of Nanga Parbat, ideal for trekkers and nature lovers.",
    descriptionUr: "نانگا پربت کے بہترین نظاروں والا جادوئی پہاڑی میدان، ٹریکرز اور فطرت سے محبت کرنے والوں کے لیے مثالی۔",
    highlights: ["Tato Village, Raikot Bridge", "Nanga Parbat Base Camp", "Wooden Huts & Bonfire Nights"],
    highlightsUr: ["ٹاٹو گاؤں، رائے کوٹ پل", "نانگا پربت بیس کیمپ", "لکڑی کے جھونپڑے اور الاؤ کی راتیں"],
    image: "/images/tours/fairy-meadows.jpg",
    planner: { roadKmRoundTrip: 1000, stayPerRoomNight: 8500, foodPerPersonDay: 2200, activitiesPerPerson: 5000, lat: 35.387, lon: 74.579 },
  },
  {
    slug: "chitral-kalash",
    name: "Chitral & Kalash",
    nameUr: "چترال و کالاش",
    region: "kpk",
    days: "5-7 Days",
    description: "Explore the cultural richness of Kalash tribes and the serene beauty of Chitral Valley.",
    descriptionUr: "کالاش قبائل کی ثقافتی دولت اور چترال ویلی کی پرسکون خوبصورتی دیکھیں۔",
    highlights: ["Bumburet, Rumbur, Chitral Town", "Tirich Mir Views", "Unique Tribal Festivals"],
    highlightsUr: ["بمبوریت، رمبور، چترال ٹاؤن", "ترچ میر کے نظارے", "منفرد قبائلی تہوار"],
    image: "/images/tours/chitral.jpg",
    planner: { roadKmRoundTrip: 880, stayPerRoomNight: 9000, foodPerPersonDay: 2200, activitiesPerPerson: 4500, lat: 35.8518, lon: 71.7865 },
  },
  {
    slug: "lahore",
    name: "Lahore (Cultural Tour)",
    nameUr: "لاہور (ثقافتی ٹور)",
    region: "punjab",
    days: "2-3 Days",
    description: "Discover the rich history, architecture, and vibrant street food scene of Lahore.",
    descriptionUr: "لاہور کی امیر تاریخ، عمارات اور مشہور دیسی کھانوں کا تجربہ کریں۔",
    highlights: ["Badshahi Mosque, Lahore Fort", "Shalimar Gardens, Wazir Khan Mosque", "Food Street & Local Bazaars"],
    highlightsUr: ["بادشاہی مسجد، لاہور قلعہ", "شالامار باغ، وزیر خان مسجد", "فوڈ سٹریٹ اور مقامی بازار"],
    image: "/images/tours/lahore.jpg",
    planner: { roadKmRoundTrip: 750, stayPerRoomNight: 11000, foodPerPersonDay: 2800, activitiesPerPerson: 3000, lat: 31.5204, lon: 74.3587 },
  },
]

export function getTour(slug: string) {
  return TOURS.find((tour) => tour.slug === slug)
}
