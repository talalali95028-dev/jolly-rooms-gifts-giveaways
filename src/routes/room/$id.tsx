import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page, rooms } from "@/components/goly";
import { Button } from "@/components/ui/button";
import { RoomAmbience } from "@/components/goly-motion";
import { Gift, Mic, MicOff } from "lucide-react";

export const Route = createFileRoute("/room/$id")({
  loader: ({ params }) => {
    const room = rooms.find((r) => r.id === params.id);
    if (!room) throw notFound();
    return room;
  },
  head: ({ loaderData }) => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: `${loaderData?.name ?? "غرفة"} — جولي` },
      { name: "description", content: "غرفة صوتية مباشرة في جولي." },
      { property: "og:title", content: `${loaderData?.name ?? "غرفة"} — جولي` },
      { property: "og:description", content: "غرفة صوتية مباشرة في جولي." },
    ],
  }),
  component: Room,
});

function Room() {
  const r = Route.useLoaderData();
  const [mic, setMic] = useState(false);
  const [reaction, setReaction] = useState(0);
  return (
    <Page title={r.name}>
      <div className="goly-tile relative overflow-hidden rounded-lg">
        <img src={r.img} alt={r.name} className="w-full aspect-square object-cover" />
        <RoomAmbience />
        {reaction > 0 && (
          <Gift key={reaction} aria-hidden="true" className="goly-gift-reaction text-gold" />
        )}
        <span className="absolute top-2 right-2 rounded-full bg-live px-2 text-xs font-bold text-primary-foreground">
          LIVE · {r.v}
        </span>
      </div>
      <p className="font-bold">المضيف: {r.host}</p>
      <div className="flex gap-2">
        <Button
          variant="royal"
          aria-pressed={mic}
          data-active={mic}
          onClick={() => setMic((m) => !m)}
          className="goly-btn flex-1 rounded-full py-2 font-bold"
        >
          {mic ? <MicOff /> : <Mic />}
          {mic ? "🎙️ إيقاف المايك" : "🎙️ طلب المايك"}
        </Button>
        <Button
          variant="royalOutline"
          onClick={() => {
            setReaction((value) => value + 1);
            toast.info("معاينة هدية 💎 — الإرسال الحقيقي غير متصل حالياً");
          }}
          className="goly-tile flex-1 rounded-full py-2 font-bold"
        >
          🎁 هدية
        </Button>
      </div>
    </Page>
  );
}
