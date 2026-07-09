import { Product, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  name: "Mirfayz",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", // Elegant clean avatar placeholder
  balance: 150000, // 150,000 so'm
  address: "Toshkent shahri, Chilonzor tumani, 9-kvartal",
  phone: "+998 90 123-45-67"
};

export const PRODUCTS: Product[] = [
  {
    id: "qizil-olma",
    name: "Qizil Olma",
    category: "Mevalar",
    price: 12000,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
    description: "Sershira, shirin va qarsildoq qizil olmalar. Samarqandning quyoshli bog'larida tabiiy usulda yetishtirilgan va qo'lda saralab terilgan.",
    origin: "Samarqand bog'lari",
    stock: 45,
    organic: true,
    rating: 4.9,
    calories: "52 kcal / 100g",
    details: [
      { label: "Navi", value: "Besh yulduz (Red Delicious)" },
      { label: "Tarkibi", value: "C vitamini, Temir, Kletchatka" },
      { label: "Saqlash muddati", value: "Salqin joyda 30 kungacha" },
      { label: "Yetkazib berish", value: "Bugun (tezkor)" }
    ]
  },
  {
    id: "yopgan-non",
    name: "Yopgan Non",
    category: "Non mahsulotlari",
    price: 4500,
    unit: "dona",
    image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=600&q=80",
    description: "Issiqqina, chetlari qarsildoq, o'rtasi yumshoqqina an'anaviy o'zbek yopgan noni. Tandir o'chog'ida g'o'za shoxlari olovida pishirilgan.",
    origin: "Issiq Tandir o'chog'i",
    stock: 20,
    organic: true,
    rating: 5.0,
    calories: "260 kcal / 100g",
    details: [
      { label: "Turi", value: "An'anaviy Obi non" },
      { label: "Tarkibi", value: "Bug'doy uni, Suv, Tuz, Xamirturush" },
      { label: "Pishirilgan vaqti", value: "Har kuni ertalabki 06:00 dan boshlab" },
      { label: "Issiqlik darajasi", value: "Yangi yopilgan" }
    ]
  },
  {
    id: "suv",
    name: "Tog' Suvi (Gazsiz)",
    category: "Ichimliklar",
    price: 3000,
    unit: "dona",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80",
    description: "Zomin tog' tizmalarining toza buloqlaridan olingan va tabiiy minerallar bilan boyitilgan tiniq ichimlik suvi. Salomatlik uchun eng ma'qul tanlov.",
    origin: "Zomin tog' bulog'i",
    stock: 120,
    organic: true,
    rating: 4.8,
    calories: "0 kcal",
    details: [
      { label: "Hajmi", value: "1.0 litr" },
      { label: "Minerallashuvi", value: "0.1 - 0.4 g/l (O'rtacha)" },
      { label: "Turi", value: "Gazsiz, tabiiy filtratsiya" },
      { label: "PH darajasi", value: "7.4 (Ishqorli)" }
    ]
  },
  {
    id: "meva",
    name: "Meva (Saralangan o'rik)",
    category: "Mevalar",
    price: 22000,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80",
    description: "Farg'ona vodiysining eng shirin, quyosh taftida pishgan asalli o'riklari va saralangan mavsumiy mevalari to'plami. Vitaminga boy va suvli.",
    origin: "Farg'ona vodiysi",
    stock: 15,
    organic: true,
    rating: 4.9,
    calories: "48 kcal / 100g",
    details: [
      { label: "Turi", value: "Subhona o'rigi" },
      { label: "Tarkibi", value: "A, C, E vitaminlari, Kaliy" },
      { label: "Pishish darajasi", value: "Mukammal pishgan" },
      { label: "Tavsiya", value: "Yuvib iste'mol qiling" }
    ]
  }
];
