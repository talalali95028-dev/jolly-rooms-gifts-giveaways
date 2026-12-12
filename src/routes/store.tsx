import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, Card, RoomGrid, rooms, avatarUrl } from "@/components/goly";
void useState; void toast; void RoomGrid; void rooms; void avatarUrl; void Card;

export const Route = createFileRoute("/store")({
  head: () => ({ meta: [
    { title: "المتجر — جولي" }, { name: "description", content: "اشترِ العملات والهدايا الفاخرة في جولي." },
    { property: "og:title", content: "المتجر — جولي" }, { property: "og:description", content: "اشترِ العملات والهدايا الفاخرة في جولي." },
  ] }),
  component: C,
});

function C() {
  const items = [["💎 1,000 عملة","4.99$"],["💎 5,000 عملة","19.99$"],["👑 تاج ذهبي","2,000 عملة"],["🏎️ سيارة فاخرة","8,000 عملة"]];
  return <Page title="المتجر"><div className="grid grid-cols-2 gap-2">{items.map(([n,p])=>(<Card key={n} className="text-center"><div className="font-bold">{n}</div><div className="text-sm opacity-80">{p}</div><button onClick={()=>toast.success("تمت إضافة "+n)} className="goly-btn mt-2 rounded-full px-3 py-1 text-xs font-bold">شراء</button></Card>))}</div></Page>;
}
