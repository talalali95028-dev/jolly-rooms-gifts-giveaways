import { Link } from "@tanstack/react-router";
import { Crown, DoorOpen, Trophy, Store } from "lucide-react";
import { RoyalPage } from "@/components/royal-page";
import { Button } from "@/components/ui/button";
import { getMember } from "@/lib/goly-pages";
export function MemberProfile({ userId }: { userId: string }) {
  const m = getMember(userId);
  if (!m) return null;
  return (
    <RoyalPage title={userId === "me" ? "ملفي الشخصي" : m.name}>
      <div className="text-center py-7">
        <Crown className="text-gold mx-auto h-9 w-9" />
        <img src={m.image} alt={m.name} className="royal-avatar h-24 w-24 mx-auto" />
        <h2 className="text-xl font-extrabold mt-3">{m.name}</h2>
        <p className="text-gold">👑 المستوى {m.level}</p>
        <p className="text-sm mt-2">{m.points.toLocaleString("en-US")} 🪙</p>
      </div>
      <Button asChild variant="royal" className="w-full h-14 text-base">
        <Link to="/private-room/$userId" params={{ userId }}>
          <DoorOpen /> {userId === "me" ? "غرفتي الخاصة" : "الغرفة الخاصة"}
        </Link>
      </Button>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Button variant="royalOutline" asChild>
          <Link to="/leaderboard">
            <Trophy />
            التصنيفات
          </Link>
        </Button>
        <Button variant="royalOutline" asChild>
          <Link to="/store">
            <Store />
            المتجر
          </Link>
        </Button>
      </div>
    </RoyalPage>
  );
}
