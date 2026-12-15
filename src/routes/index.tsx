import { createFileRoute, Link } from "@tanstack/react-router";
import { BottomNav, RoomGrid } from "@/components/goly";
import { Trophy, BarChart3, Mic, Gem, Users, Flame, ChevronLeft } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import chest from "@/assets/chest.jpg.asset.json";
import crown from "@/assets/crown.jpg.asset.json";
import { GolyMarquee } from "@/components/goly-marquee";
import { Button } from "@/components/ui/button";
import { useMotionVisibility } from "@/hooks/use-motion-visibility";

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
function Index() {
  const ref = useMotionVisibility<HTMLElement>(".goly-hero, .goly-section-heading");
  return (
    <div dir="rtl" className="goly-bg min-h-screen font-display text-gold">
      <main ref={ref} className="goly-home mx-auto max-w-md pb-28">
        <div className="goly-hero">
          <img src={hero.url} alt="مرحباً بك في جولي" className="w-full" fetchPriority="high" />
        </div>
        <div className="goly-actions grid grid-cols-5 gap-2 px-3">
          {actions.map(({ label, Icon, live, to }) => (
            <Button
              asChild
              variant="royalOutline"
              key={label}
              className={`goly-action goly-enter goly-tile relative flex h-auto min-w-0 flex-col items-center gap-1 whitespace-normal rounded-lg px-1 py-3 ${live ? "goly-action-live" : ""}`}
            >
              <Link to={to}>
                {live && (
                  <span className="absolute top-1 rounded bg-live px-1 text-[9px] font-bold text-primary-foreground">
                    LIVE
                  </span>
                )}
                <Icon className="goly-action-icon" />
                <span className="text-[11px] font-bold leading-tight text-center">{label}</span>
              </Link>
            </Button>
          ))}
        </div>
        <GolyMarquee />
        <div className="goly-section-heading mx-3 mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2">
          <span className="flex min-w-0 items-center gap-2 font-bold">
            <Flame className="h-5 w-5 shrink-0 text-live" />
            غرف مميزة الآن
          </span>
          <Button asChild variant="royalOutline" className="px-2 text-sm">
            <Link to="/rooms">
              عرض الكل
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="px-3 mt-3">
          <RoomGrid />
        </div>
        <div className="goly-promos grid grid-cols-2 gap-2 px-3 mt-3">
          {[
            {
              t: "مسابقات حصرية",
              s: "جوائز قيمة بانتظارك",
              b: "انضم الآن",
              img: crown.url,
              to: "/contests" as const,
            },
            {
              t: "هدايا فاخرة",
              s: "أرسل هديتك المميزة",
              b: "إرسال الآن",
              img: chest.url,
              to: "/gifts" as const,
            },
          ].map((p) => (
            <div
              key={p.t}
              className="goly-tile goly-enter goly-shine goly-promo relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-1 overflow-hidden rounded-lg p-2"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold">{p.t}</h3>
                <p className="text-[11px] text-royal-text">{p.s}</p>
                <Button asChild variant="royal" className="mt-2 px-2 text-[11px]">
                  <Link to={p.to}>{p.b}</Link>
                </Button>
              </div>
              <img
                src={p.img}
                loading="lazy"
                decoding="async"
                alt=""
                className="goly-promo-image h-14 w-14 shrink-0 rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
