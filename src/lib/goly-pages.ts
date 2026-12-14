import coins from "@/assets/coins.asset.json";
import vip from "@/assets/vip.asset.json";
import bundle from "@/assets/bundle.asset.json";
import gift from "@/assets/gift-box.asset.json";
import car from "@/assets/car.asset.json";
import dragon from "@/assets/dragon.asset.json";
import queen from "@/assets/queen.asset.json";
import king from "@/assets/king.asset.json";
import woman from "@/assets/woman.asset.json";
import man from "@/assets/man.asset.json";

export const coinOffers = [
  { id: "small", coins: 550, price: 0.99 },
  { id: "medium", coins: 1650, price: 2.99 },
  { id: "large", coins: 2750, price: 4.99 },
] as const;
export const storeProducts = [
  { id: "bundle", name: "حزمة العملات", price: 9.99, bonus: 10, image: bundle.url },
  { id: "vip", name: "بطاقة VIP", price: 19.99, bonus: 20, image: vip.url },
  { id: "coins", name: "هدية ضخمة", price: 49.99, bonus: 50, image: coins.url },
  { id: "dragon", name: "حزمة التنين", price: 14.99, bonus: 20, image: dragon.url },
  { id: "car", name: "سيارة فخمة", price: 29.99, bonus: 30, image: car.url },
  { id: "gift", name: "هدية مميزة", price: 99.99, bonus: 70, image: gift.url },
] as const;
export const members = [
  { id: "ahmed", name: "أحمد الملك", level: 45, points: 125430, image: king.url },
  { id: "beauty", name: "ملكة الجمال", level: 44, points: 98750, image: woman.url },
  { id: "legend", name: "الأسطورة", level: 43, points: 87320, image: man.url },
  { id: "goly", name: "جولي الفاتنة 💗", level: 42, points: 75660, image: queen.url },
  { id: "king", name: "ملك التحدي", level: 40, points: 68920, image: king.url },
  { id: "light", name: "نور القلوب", level: 38, points: 62740, image: woman.url },
  { id: "abu", name: "أبو العز", level: 36, points: 58210, image: man.url },
  { id: "me", name: "أنس الذهبي", level: 45, points: 12860, image: queen.url },
] as const;
export function getMember(id: string) {
  return members.find((m) => m.id === id);
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — جولي` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — جولي` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
