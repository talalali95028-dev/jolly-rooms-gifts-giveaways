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

export const Route = createFileRoute("/live")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "الغرف المباشرة — جولي" },
      { name: "description", content: "انضم للغرف الصوتية المباشرة الآن." },
      { property: "og:title", content: "الغرف المباشرة — جولي" },
      { property: "og:description", content: "انضم للغرف الصوتية المباشرة الآن." },
    ],
  }),
  component: C,
});

function C() {
  return (
    <Page title="الغرف المباشرة">
      <RoomGrid />
    </Page>
  );
}
