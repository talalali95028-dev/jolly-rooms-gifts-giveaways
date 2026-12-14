import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, Coins } from "lucide-react";
import { RoyalPage } from "@/components/royal-page";
import { Button } from "@/components/ui/button";
import { members, pageHead } from "@/lib/goly-pages";
export const Route = createFileRoute("/leaderboard")({
  head: () => pageHead("التصنيفات", "تصنيفات جولي اليومية والأسبوعية والشهرية."),
  component: Rankings,
});
function Rankings() {
  const [category, setCategory] = useState("المليونيرات");
  const [period, setPeriod] = useState("يومي");
  const listed =
    category === "أعلى المتفاعلين"
      ? [...members.slice(0, 7)].reverse()
      : category === "أعلى الداعمين"
        ? [...members.slice(0, 7)].sort((a, b) => a.level - b.level)
        : [...members.slice(0, 7)];
  const multiplier = period === "أسبوعي" ? 7 : period === "شهري" ? 30 : 1;
  const top = listed.slice(0, 3);
  const arranged = [top[1], top[0], top[2]];
  return (
    <RoyalPage title="التصنيفات">
      <div className="royal-tabs">
        {["أعلى الداعمين", "أعلى المتفاعلين", "المليونيرات"].map((t) => (
          <Button
            key={t}
            variant="royalOutline"
            aria-pressed={category === t}
            onClick={() => setCategory(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div className="royal-tabs px-9">
        {["يومي", "أسبوعي", "شهري"].map((t) => (
          <Button
            key={t}
            variant="royalOutline"
            aria-pressed={period === t}
            onClick={() => setPeriod(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div className="royal-podium">
        {arranged.map(
          (m, i) =>
            m && (
              <Link
                to="/profile/$userId"
                params={{ userId: m.id }}
                key={m.id}
                className={`royal-winner ${i === 1 ? "first" : i === 0 ? "second" : ""}`}
              >
                <Crown className="royal-winner-crown" />
                <img src={m.image} alt={m.name} className="royal-avatar" />
                <span className="block text-sm font-extrabold text-gold">
                  {i === 1 ? "الأول" : i === 0 ? "الثاني" : "الثالث"}
                </span>
                <b className="block text-sm min-h-10">{m.name}</b>
                <strong className="text-gold text-sm" dir="ltr">
                  {(m.points * multiplier).toLocaleString("en-US")} 🪙
                </strong>
              </Link>
            ),
        )}
      </div>
      <div className="space-y-2">
        {listed.slice(3).map((m, i) => (
          <Link
            key={m.id}
            to="/profile/$userId"
            params={{ userId: m.id }}
            className="royal-rank-row"
          >
            <span className="font-bold w-4">{i + 4}</span>
            <img src={m.image} alt="" className="royal-avatar" />
            <span className="flex-1 min-w-0">
              <b className="text-sm truncate block">{m.name}</b>
              <span className="royal-level">Lv.{m.level}</span>
            </span>
            <span className="text-gold text-sm font-bold flex items-center gap-1" dir="ltr">
              {(m.points * multiplier).toLocaleString("en-US")}
              <Coins className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
      <Link to="/me" className="royal-rank-row royal-self mt-3">
        <span className="font-extrabold">30+</span>
        <img src={members[7]?.image} alt="" className="royal-avatar" />
        <div className="flex-1">
          <b>أنس الذهبي</b>
          <span className="royal-level">Lv.45</span>
        </div>
        <strong dir="ltr">{(12860 * multiplier).toLocaleString("en-US")} 🪙</strong>
      </Link>
    </RoyalPage>
  );
}
