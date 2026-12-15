import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BottomNav, RoomGrid } from "@/components/goly";
import { Trophy, BarChart3, Mic, Gem, Users, Flame, ChevronLeft } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import chest from "@/assets/chest.jpg.asset.json";
import crown from "@/assets/crown.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "جولي — عالم ترفيهي اجتماعي فاخر" },
      { name: "description", content: "غرف صوتية مباشرة، هدايا فاخرة ومسابقات حصرية في جولي." },
      { property: "og:title", content: "جولي Goly Live Social" },
      { property: "og:description", content: "عالم ترفيهي اجتماعي فاخر بغرف مباشرة ومسابقات." },
    ],
  }),
  component: Index,
});

const actions = [
  { label: "المجتمع", Icon: Users, to: "/community" as const },
  { label: "المتجر", Icon: Gem, to: "/store" as const },
  { label: "الغرف المباشرة", Icon: Mic, to: "/live" as const, live: true },
  { label: "التصنيفات", Icon: BarChart3, to: "/leaderboard" as const },
  { label: "المسابقات", Icon: Trophy, to: "/contests" as const },
];

function CinematicIntro({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 7600);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="goly-cinematic-intro" role="dialog" aria-label="مقدمة جولي السينمائية">
      <div className="goly-cinema-stars" aria-hidden="true" />
      <div className="goly-palace-hall" aria-hidden="true">
        <div className="goly-palace-ceiling" />
        <div className="goly-palace-arch goly-palace-arch-left" />
        <div className="goly-palace-arch goly-palace-arch-right" />
        <div className="goly-palace-columns goly-palace-columns-left" />
        <div className="goly-palace-columns goly-palace-columns-right" />
        <div className="goly-palace-door-frame"><div className="goly-palace-door"><span /><span /></div></div>
        <div className="goly-palace-floor" />
      </div>
      <div className="goly-cinema-light" aria-hidden="true" />
      <div className="goly-cinema-brand">
        <div className="goly-cinema-monogram">G</div>
        <div className="goly-cinema-word">GOLY</div>
        <p>عالمك… حيث تبدأ اللحظات الاستثنائية</p>
      </div>
      <button type="button" className="goly-cinema-skip" onClick={onFinish}>تخطي المقدمة <span aria-hidden="true">←</span></button>
    </div>
  );
}

function Index() {
  const [showIntro, setShowIntro] = useState(true);
  return (
    <div dir="rtl" className="goly-bg min-h-screen font-display text-gold">
      {showIntro && <CinematicIntro onFinish={() => setShowIntro(false)} />}
      <div className="mx-auto max-w-md pb-28">
        <img src={hero.url} alt="مرحباً بك في جولي" className="w-full goly-hero-image" />
        <div className="grid grid-cols-5 gap-2 px-3 -mt-2">
          {actions.map(({ label, Icon, live, to }) => (
            <Link key={label} to={to} className={`goly-tile goly-interactive-tile relative flex flex-col items-center gap-1 rounded-2xl py-3 ${live ? "bg-live" : ""}`}>
              {live && <span className="absolute top-1 rounded bg-live px-1 text-[9px] font-bold text-primary-foreground">LIVE</span>}
              <Icon className="h-7 w-7" />
              <span className="text-[11px] font-bold leading-tight text-center">{label}</span>
            </Link>
          ))}
        </div>
        <div className="goly-tile goly-section-glow mx-3 mt-4 flex items-center justify-between rounded-full px-4 py-2">
          <span className="flex items-center gap-2 font-bold"><Flame className="h-5 w-5 text-live" />غرف مميزة الآن</span>
          <Link to="/rooms" className="flex items-center text-sm">عرض الكل<ChevronLeft className="h-4 w-4" /></Link>
        </div>
        <div className="px-3 mt-3"><RoomGrid /></div>
        <div className="grid grid-cols-2 gap-2 px-3 mt-3">
          {[{ t: "مسابقات حصرية", s: "جوائز قيمة بانتظارك", b: "انضم الآن", img: crown.url, to: "/contests" as const }, { t: "هدايا فاخرة", s: "أرسل هديتك المميزة", b: "إرسال الآن", img: chest.url, to: "/gifts" as const }].map((p) => (
            <div key={p.t} className="goly-tile goly-promo-card flex items-center gap-1 rounded-2xl p-2">
              <div className="flex-1">
                <h3 className="text-sm font-extrabold">{p.t}</h3>
                <p className="text-[10px] text-gold/80">{p.s}</p>
                <Link to={p.to} className="goly-btn mt-1 inline-block rounded-full px-3 py-1 text-[11px] font-bold">{p.b}</Link>
              </div>
              <img src={p.img} alt="" className="h-16 w-16 rounded-lg object-cover" />
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
