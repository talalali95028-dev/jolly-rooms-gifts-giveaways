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

export const Route = createFileRoute("/moments")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "اللحظات — جولي" },
      { name: "description", content: "أجمل لحظات أعضاء جولي." },
      { property: "og:title", content: "اللحظات — جولي" },
      { property: "og:description", content: "أجمل لحظات أعضاء جولي." },
    ],
  }),
  component: C,
});

function C() {
  return (
    <Page title="اللحظات">
      <div className="grid grid-cols-2 gap-2">
        {[...rooms, ...rooms].map((r, i) => (
          <div key={i} className="goly-tile overflow-hidden rounded-xl">
            <img src={r.img} alt={r.name} className="aspect-square w-full object-cover" />
            <p className="p-2 text-xs font-bold">{r.host} ▶</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
