import { Link, useRouter } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ChevronRight, User, Home, Play, MessageCircle, Users } from "lucide-react";
import r1 from "@/assets/r1.jpg.asset.json";
import r2 from "@/assets/r2.jpg.asset.json";
import r3 from "@/assets/r3.jpg.asset.json";
import avatar from "@/assets/avatar.jpg.asset.json";
import { Button } from "@/components/ui/button";

export const rooms = [
  { id: "smart", name: "جولي الذكية", img: r3.url, v: "6.9K", host: "ليان" },
  { id: "friends", name: "الأصدقاء دائماً", img: r2.url, v: "8.7K", host: "فارس" },
  { id: "roses", name: "سهرة الورد", img: r1.url, v: "12.5K", host: "جوري" },
];
export const avatarUrl = avatar.url;

const nav = [
  { label: "أنا", Icon: User, to: "/me" },
  { label: "الرسائل", Icon: MessageCircle, to: "/messages", badge: 5 },
  { label: "الغرف", Icon: Users, to: "/rooms" },
  { label: "اللحظات", Icon: Play, to: "/moments" },
  { label: "الرئيسية", Icon: Home, to: "/" },
] as const;

export function BottomNav() {
  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="goly-bottom-nav fixed inset-x-0 bottom-0 z-20 mx-auto grid max-w-md grid-cols-5 gap-1 p-2 bg-ink/90"
    >
      {nav.map(({ label, Icon, to, ...rest }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: true }}
          activeProps={{ className: "goly-tile" }}
          className="goly-nav-link relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-lg py-2 text-xs font-bold"
        >
          {"badge" in rest && (
            <span className="absolute top-0 left-4 rounded-full bg-live px-1.5 text-[10px] text-primary-foreground">
              {rest.badge}
            </span>
          )}
          <Icon className="h-6 w-6" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function Page({ title, children }: { title: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <div dir="rtl" className="goly-bg min-h-screen font-display text-gold">
      <div className="mx-auto max-w-md px-3 pb-28">
        <header className="goly-page-header sticky top-0 z-10 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 py-4 bg-ink/60 backdrop-blur -mx-3 px-3">
          <Button
            variant="royalOutline"
            size="icon"
            aria-label="رجوع"
            onClick={() => router.history.back()}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
          <h1 className="min-w-0 text-xl font-extrabold">{title}</h1>
        </header>
        <main className="goly-page-content mt-3 space-y-3">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`goly-tile goly-enter rounded-lg p-3 ${className}`}>{children}</div>;
}

export function RoomGrid() {
  return (
    <div className="goly-room-grid grid grid-cols-3 gap-2">
      {rooms.map((r) => (
        <Link
          key={r.id}
          to="/room/$id"
          params={{ id: r.id }}
          className="goly-tile goly-room goly-enter goly-shine relative min-w-0 overflow-hidden rounded-lg"
        >
          <img
            src={r.img}
            alt={r.name}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
          <span className="absolute top-1 right-1 rounded-full bg-live px-2 text-[10px] font-bold text-primary-foreground">
            LIVE
          </span>
          <span className="absolute top-1 left-1 rounded-full bg-ink/70 px-1.5 text-[10px]">
            {r.v}
          </span>
          <div className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1 text-xs font-bold truncate">
            {r.name}
          </div>
        </Link>
      ))}
    </div>
  );
}
