import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, Card, RoomGrid, rooms, avatarUrl } from "@/components/goly";
void useState; void toast; void RoomGrid; void rooms; void avatarUrl; void Card;

export const Route = createFileRoute("/rooms")({
  head: () => ({ meta: [
    { title: "الغرف — جولي" }, { name: "description", content: "تصفح جميع غرف جولي." },
    { property: "og:title", content: "الغرف — جولي" }, { property: "og:description", content: "تصفح جميع غرف جولي." },
  ] }),
  component: C,
});

function C() {
  return <Page title="كل الغرف"><RoomGrid/><RoomGrid/></Page>;
}
