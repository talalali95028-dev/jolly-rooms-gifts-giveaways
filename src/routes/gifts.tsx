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

export const Route = createFileRoute("/gifts")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "الهدايا — جولي" },
      { name: "description", content: "أرسل هدايا فاخرة لأصدقائك." },
      { property: "og:title", content: "الهدايا — جولي" },
      { property: "og:description", content: "أرسل هدايا فاخرة لأصدقائك." },
    ],
  }),
  component: C,
});

function C() {
  const g = ["🌹 وردة", "💎 ماسة", "👑 تاج", "🏰 قصر", "🚀 صاروخ", "💍 خاتم"];
  return (
    <Page title="هدايا فاخرة">
      <div className="grid grid-cols-3 gap-2">
        {g.map((x) => (
          <button
            key={x}
            onClick={() => toast.success("تم إرسال " + x)}
            className="goly-tile rounded-2xl py-4 font-bold"
          >
            {x}
          </button>
        ))}
      </div>
    </Page>
  );
}
