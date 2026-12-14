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

export const Route = createFileRoute("/contests")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "المسابقات — جولي" },
      { name: "description", content: "مسابقات حصرية وجوائز قيمة." },
      { property: "og:title", content: "المسابقات — جولي" },
      { property: "og:description", content: "مسابقات حصرية وجوائز قيمة." },
    ],
  }),
  component: C,
});

function C() {
  const [joined, setJoined] = useState<string[]>([]);
  const list = ["مسابقة ملك الليلة", "تحدي الأصوات", "سباق الهدايا"];
  return (
    <Page title="المسابقات">
      {list.map((n) => (
        <Card key={n} className="flex items-center justify-between">
          <b>🏆 {n}</b>
          <button
            onClick={() => {
              setJoined((j) => [...j, n]);
              toast.success("تم الانضمام");
            }}
            disabled={joined.includes(n)}
            className="goly-btn rounded-full px-3 py-1 text-xs font-bold disabled:opacity-60"
          >
            {joined.includes(n) ? "منضم ✓" : "انضم الآن"}
          </button>
        </Card>
      ))}
    </Page>
  );
}
