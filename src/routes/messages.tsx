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

export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "الرسائل — جولي" },
      { name: "description", content: "رسائلك في جولي." },
      { property: "og:title", content: "الرسائل — جولي" },
      { property: "og:description", content: "رسائلك في جولي." },
    ],
  }),
  component: C,
});

function C() {
  const m = [
    ["جوري", "شكراً على الهدية 💛"],
    ["فارس", "تعال الغرفة!"],
    ["ليان", "مبروك الفوز 🏆"],
    ["نور", "مساء الخير"],
    ["فريق جولي", "مرحباً بك في جولي"],
  ];
  return (
    <Page title="الرسائل">
      {m.map(([n, t]) => (
        <Card key={n} className="flex items-center gap-3">
          <img src={avatarUrl} alt="" className="h-10 w-10 rounded-full" />
          <div>
            <b>{n}</b>
            <p className="text-xs opacity-80">{t}</p>
          </div>
        </Card>
      ))}
    </Page>
  );
}
