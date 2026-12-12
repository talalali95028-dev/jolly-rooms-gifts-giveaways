import { createFileRoute } from "@tanstack/react-router";
import { Trophy, BarChart3, Mic, Gem, Users, Flame, ChevronLeft, User, Home, Play, MessageCircle } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import r1 from "@/assets/r1.jpg.asset.json";
import r2 from "@/assets/r2.jpg.asset.json";
import r3 from "@/assets/r3.jpg.asset.json";
import chest from "@/assets/chest.jpg.asset.json";
import crown from "@/assets/crown.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "جولي — عالم ترفيهي اجتماعي فاخر" },
      { name: "description", content: "غرف صوتية مباشرة، هدايا فاخرة ومسابقات حصرية في جولي." },
      { property: "og:title", content: "جولي Goly Live Social" },
      { property: "og:description", content: "عالم ترفيهي اجتماعي فاخر بغرف مباشرة ومسابقات." },
    ],
  }),
  component: Index,
});

const actions = [
  { label: "المجتمع", Icon: Users },
  { label: "المتجر", Icon: Gem },
  { label: "الغرف المباشرة", Icon: Mic, live: true },
  { label: "المتصدرين", Icon: BarChart3 },
  { label: "المسابقات", Icon: Trophy },
];
const rooms = [
  { name: "جولي الذكية", img: r3.url, v: "6.9K" },
  { name: "الأصدقاء دائماً", img: r2.url, v: "8.7K" },
  { name: "سهرة الورد", img: r1.url, v: "12.5K" },
];
const nav = [
  { label: "أنا", Icon: User },
  { label: "الرسائل", Icon: MessageCircle, badge: 5 },
  { label: "الغرف", Icon: Users, active: true },
  { label: "اللحظات", Icon: Play },
  { label: "الرئيسية", Icon: Home },
];

function Index() {
  return (
    <div dir="rtl" className="goly-bg min-h-screen font-display text-gold">
      <div className="mx-auto max-w-md pb-28">
        <img src={hero.url} alt="مرحباً بك في جولي" className="w-full" />
        <div className="grid grid-cols-5 gap-2 px-3 -mt-2">
          {actions.map(({ label, Icon, live }) => (
            <button key={label} className={`goly-tile relative flex flex-col items-center gap-1 rounded-2xl py-3 ${live ? "bg-live" : ""}`}>
              {live && <span className="absolute top-1 rounded bg-live px-1 text-[9px] font-bold text-primary-foreground">LIVE</span>}
              <Icon className="h-7 w-7" />
              <span className="text-[11px] font-bold leading-tight text-center">{label}</span>
            </button>
          ))}
        </div>
        <div className="goly-tile mx-3 mt-4 flex items-center justify-between rounded-full px-4 py-2">
          <span className="flex items-center gap-2 font-bold"><Flame className="h-5 w-5 text-live" />غرف مميزة الآن</span>
          <button className="flex items-center text-sm">عرض الكل<ChevronLeft className="h-4 w-4" /></button>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 mt-3">
          {rooms.map((r) => (
            <div key={r.name} className="goly-tile relative overflow-hidden rounded-xl">
              <img src={r.img} alt={r.name} className="aspect-[4/5] w-full object-cover" />
              <span className="absolute top-1 right-1 rounded-full bg-live px-2 text-[10px] font-bold text-primary-foreground">LIVE</span>
              <span className="absolute top-1 left-1 rounded-full bg-ink/70 px-1.5 text-[10px]">{r.v}</span>
              <div className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1 text-xs font-bold truncate">{r.name}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 px-3 mt-3">
          {[{ t: "مسابقات حصرية", s: "جوائز قيمة بانتظارك", b: "انضم الآن", img: crown.url }, { t: "هدايا فاخرة", s: "أرسل هديتك المميزة", b: "إرسال الآن", img: chest.url }].map((p) => (
            <div key={p.t} className="goly-tile flex items-center gap-1 rounded-2xl p-2">
              <div className="flex-1">
                <h3 className="text-sm font-extrabold">{p.t}</h3>
                <p className="text-[10px] text-gold/80">{p.s}</p>
                <button className="goly-btn mt-1 rounded-full px-3 py-1 text-[11px] font-bold">{p.b}</button>
              </div>
              <img src={p.img} alt="" className="h-16 w-16 rounded-lg object-cover" />
            </div>
          ))}
        </div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 mx-auto grid max-w-md grid-cols-5 gap-1 p-2 bg-ink/90">
        {nav.map(({ label, Icon, badge, active }) => (
          <button key={label} className={`relative flex flex-col items-center rounded-2xl py-2 text-xs font-bold ${active ? "goly-tile" : ""}`}>
            {badge && <span className="absolute top-0 left-4 rounded-full bg-live px-1.5 text-[10px] text-primary-foreground">{badge}</span>}
            <Icon className="h-6 w-6" />{label}
          </button>
        ))}
      </nav>
    </div>
  );
}
