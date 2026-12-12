import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, Card, RoomGrid, rooms, avatarUrl } from "@/components/goly";
void useState; void toast; void RoomGrid; void rooms; void avatarUrl; void Card;

export const Route = createFileRoute("/leaderboard")({
  head: () => ({ meta: [
    { title: "المتصدرين — جولي" }, { name: "description", content: "أكثر الأعضاء تألقاً في جولي." },
    { property: "og:title", content: "المتصدرين — جولي" }, { property: "og:description", content: "أكثر الأعضاء تألقاً في جولي." },
  ] }),
  component: C,
});

function C() {
  const top = ["جوري","فارس","ليان","أنس الذهبي","نور"];
  return <Page title="المتصدرين">{top.map((n,i)=>(<Card key={n} className="flex items-center gap-3"><span className="text-2xl font-extrabold w-8">{i+1}</span><img src={avatarUrl} alt="" className="h-10 w-10 rounded-full"/><b className="flex-1">{n}</b><span className="text-sm">{(50-i*7)*1000} 💎</span></Card>))}</Page>;
}
