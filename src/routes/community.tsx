import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, Card, RoomGrid, rooms, avatarUrl } from "@/components/goly";
void useState;
void toast;
void RoomGrid;
void rooms;
void avatarUrl;
void Card;

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "المجتمع — جولي" },
      { name: "description", content: "تواصل مع أعضاء مجتمع جولي." },
      { property: "og:title", content: "المجتمع — جولي" },
      { property: "og:description", content: "تواصل مع أعضاء مجتمع جولي." },
    ],
  }),
  component: C,
});

function C() {
  const posts = [
    ["جوري", "أجمل سهرة الليلة في غرفة الورد 🌹"],
    ["فارس", "مين جاهز لمسابقة الليلة؟ 🏆"],
    ["ليان", "شكراً على الهدايا يا أصدقاء 💛"],
  ];
  const [liked, setLiked] = useState<number[]>([]);
  return (
    <Page title="المجتمع">
      {posts.map(([n, t], i) => (
        <Card key={i}>
          <div className="flex items-center gap-2">
            <img src={avatarUrl} alt="" className="h-9 w-9 rounded-full" />
            <b>{n}</b>
          </div>
          <p className="mt-2 text-sm">{t}</p>
          <button
            onClick={() => setLiked((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]))}
            className="goly-btn mt-2 rounded-full px-3 py-1 text-xs font-bold"
          >
            {liked.includes(i) ? "💛 أعجبني" : "🤍 إعجاب"}
          </button>
        </Card>
      ))}
    </Page>
  );
}
