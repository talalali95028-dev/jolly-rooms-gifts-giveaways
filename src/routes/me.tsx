import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, Card, RoomGrid, rooms, avatarUrl } from "@/components/goly";
void useState; void toast; void RoomGrid; void rooms; void avatarUrl; void Card;

export const Route = createFileRoute("/me")({
  head: () => ({ meta: [
    { title: "حسابي — جولي" }, { name: "description", content: "ملفك الشخصي في جولي." },
    { property: "og:title", content: "حسابي — جولي" }, { property: "og:description", content: "ملفك الشخصي في جولي." },
  ] }),
  component: C,
});

function C() {
  return <Page title="أنا"><Card className="text-center"><img src={avatarUrl} alt="" className="mx-auto h-20 w-20 rounded-full"/><h2 className="mt-2 text-lg font-extrabold">أنس الذهبي ✔</h2><p className="text-sm">👑 المستوى 45</p><p className="mt-1 font-bold">💰 125,860</p></Card></Page>;
}
