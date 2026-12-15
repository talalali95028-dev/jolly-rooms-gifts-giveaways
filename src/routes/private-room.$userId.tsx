import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Crown,
  Trophy,
  Gift,
  Users,
  MessageCircle,
  Settings,
  Star,
  Play,
  Square,
  ChevronRight,
  Mic,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getMember, members, pageHead } from "@/lib/goly-pages";
import palace from "@/assets/palace.asset.json";
import crown from "@/assets/room-crown.asset.json";
import { RoomAmbience } from "@/components/goly-motion";
export const Route = createFileRoute("/private-room/$userId")({
  loader: ({ params }) => {
    const m = getMember(params.userId);
    if (!m) throw notFound();
    return m;
  },
  head: ({ loaderData }) =>
    pageHead(
      `الغرفة الخاصة · ${loaderData?.name ?? "جولي"}`,
      "غرفة جولي الخاصة بالمستخدم والبث المباشر.",
    ),
  component: PrivateRoom,
});
function PrivateRoom() {
  const m = Route.useLoaderData();
  const owner = m.id === "me";
  const [filter, setFilter] = useState("الكل");
  const [live, setLive] = useState(false);
  const [panel, setPanel] = useState("");
  const [draft, setDraft] = useState("");
  const [welcome, setWelcome] = useState("مرحباً بكم في عالم Goly الرائع 💛");
  const [messages, setMessages] = useState([
    { name: "جولي الجميلة 💗", text: "أهلاً وسهلاً بالجميع" },
  ]);
  const [selectedGift, setSelectedGift] = useState("");
  const [seat, setSeat] = useState<number | null>(null);
  const guests = members.filter((x) => x.id !== m.id).slice(0, 6);
  return (
    <div className="royal-page" dir="rtl">
      <main className="royal-phone">
        <img src={palace.url} alt="قصر ذهبي" className="royal-room-bg" />
        <div className="royal-room-shade" />
        <RoomAmbience />
        <div className="royal-body pt-4">
          <header className="flex items-center gap-2">
            <Button asChild variant="royalOutline" size="icon" title="الملف الشخصي">
              <Link to={owner ? "/me" : "/profile/$userId"} params={{ userId: m.id }}>
                <ChevronRight />
              </Link>
            </Button>
            <div className="flex-1 flex items-center gap-2 min-w-0">
              <img src={m.image} alt="" className="royal-avatar w-12" />
              <div className="min-w-0">
                <h1 className="font-extrabold text-base truncate">{m.name} ✓</h1>
                <span className="text-xs">👑 المستوى {m.level}</span>
              </div>
            </div>
            <Button variant="royalOutline" size="icon" title="التصنيفات" asChild>
              <Link to="/leaderboard">
                <Crown />
              </Link>
            </Button>
          </header>
          <div className="flex justify-between items-start mt-3">
            <div className="space-y-2">
              <Button asChild variant="royalOutline" size="sm">
                <Link to="/store">🪙 {owner ? "125,860" : m.points.toLocaleString("en-US")} +</Link>
              </Button>
              <br />
              <Button asChild variant="royalOutline" size="sm">
                <Link to="/leaderboard">
                  <Trophy />
                  التصنيفات
                </Link>
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                variant="royalOutline"
                size="icon"
                title="المشاركون"
                onClick={() => setPanel("المشاركون")}
              >
                <Users />
              </Button>
              <Button
                variant="royalOutline"
                size="icon"
                title="الهدايا"
                onClick={() => setPanel("الهدايا")}
              >
                <Gift />
              </Button>
            </div>
          </div>
          <div className="royal-seats">
            <div className="royal-room-center">
              <img src={crown.url} alt="تاج الغرفة" />
              <h2 className="text-xl font-extrabold">{live ? "البث المباشر" : "الغرفة الخاصة"}</h2>
              <span className="royal-outline inline-block px-4 mt-2 text-xs">
                {live ? "🔴 معاينة البث" : "💛 أهلاً بكم"}
              </span>
            </div>
            {guests.map((g, i) => (
              <div className="royal-seat" key={g.id}>
                <Button
                  variant="ghost"
                  title={`مقعد ${g.name}`}
                  aria-pressed={seat === i}
                  onClick={() => {
                    setSeat(i);
                    setPanel("المقعد");
                  }}
                >
                  <img src={g.image} alt={g.name} />
                </Button>
                <span className="text-[10px] block mt-1 truncate">{g.name}</span>
              </div>
            ))}
          </div>
          <div className="royal-tabs">
            {["الكل", "صداقة", "مبادئ", "عائلة"].map((t) => (
              <Button
                key={t}
                variant="royalOutline"
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
              >
                {t}
              </Button>
            ))}
          </div>
          <div className="space-y-2" aria-live="polite">
            {messages
              .filter((_, i) => filter === "الكل" || i === 0)
              .map((msg, i) => (
                <div key={i} className="royal-chat flex items-center gap-2">
                  <img src={members[3]?.image} alt="" className="royal-avatar w-9" />
                  <div className="flex-1">
                    <b className="text-xs">{msg.name}</b>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                  <Gift className="text-gold h-6 w-6" />
                </div>
              ))}
          </div>
          <p className="royal-chat mt-2 text-center text-sm">{welcome}</p>
          <footer className="royal-room-footer">
            <Button variant="royal" size="icon" title="الدردشة" onClick={() => setPanel("الدردشة")}>
              <MessageCircle />
            </Button>
            <Button
              variant="royal"
              size="icon"
              title="المشاركون"
              onClick={() => setPanel("المشاركون")}
            >
              <Users />
            </Button>
            <Button
              variant="royalOutline"
              className="flex-1"
              data-active={live}
              onClick={() => (owner ? setPanel("البث") : setPanel("طلب المايك"))}
            >
              {live ? <Square /> : owner ? <Play /> : <Mic />}
              {live ? "إنهاء المعاينة" : owner ? "ابدأ البث" : "طلب المايك"}
            </Button>
            <Button
              variant="royal"
              size="icon"
              title="شارة الغرفة"
              onClick={() => setPanel("شارة الغرفة")}
            >
              <Star />
            </Button>
            {owner && (
              <Button
                variant="royal"
                size="icon"
                title="إعدادات الغرفة"
                onClick={() => setPanel("إعدادات الغرفة")}
              >
                <Settings />
              </Button>
            )}
          </footer>
        </div>
        <Dialog
          open={!!panel}
          onOpenChange={(o) => {
            if (!o) setPanel("");
          }}
        >
          <DialogContent className="royal-dialog max-w-sm" dir="rtl">
            <DialogTitle>{panel}</DialogTitle>
            <DialogDescription className="text-royal-text">
              {panel === "البث"
                ? "هذه معاينة للغرفة؛ البث الصوتي الحقيقي غير متصل حالياً."
                : panel === "طلب المايك"
                  ? "طلبات المايك الحقيقية غير متاحة حالياً."
                  : "غرفة " + m.name}
            </DialogDescription>
            {panel === "المشاركون" &&
              guests.map((g) => (
                <Link
                  key={g.id}
                  to="/profile/$userId"
                  params={{ userId: g.id }}
                  className="flex gap-2 items-center"
                >
                  <img src={g.image} alt="" className="royal-avatar w-9" />
                  {g.name}
                </Link>
              ))}
            {panel === "الهدايا" && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {["🌹", "💎", "👑", "🎁", "🚀", "💍"].map((g) => (
                    <Button
                      variant="royalOutline"
                      key={g}
                      aria-pressed={selectedGift === g}
                      onClick={() => setSelectedGift(g)}
                      className="h-14 text-2xl"
                    >
                      {g}
                    </Button>
                  ))}
                </div>
                {selectedGift && (
                  <p key={selectedGift} className="goly-reaction">
                    تم اختيار {selectedGift} — إرسال الهدايا غير متصل حالياً.
                  </p>
                )}
              </>
            )}
            {panel === "الدردشة" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draft.trim()) return;
                  setMessages((v) => [...v, { name: "أنت", text: draft.trim() }]);
                  setDraft("");
                  setPanel("");
                }}
                className="space-y-3"
              >
                <input
                  aria-label="رسالتك"
                  placeholder="رسالتك"
                  maxLength={200}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="w-full rounded-md border border-gold-deep bg-ink p-3"
                />
                <Button variant="royal" type="submit" disabled={!draft.trim()}>
                  إضافة للمعاينة
                </Button>
              </form>
            )}
            {panel === "إعدادات الغرفة" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPanel("");
                }}
                className="space-y-3"
              >
                <label className="block text-sm">
                  رسالة الترحيب
                  <input
                    value={welcome}
                    onChange={(e) => setWelcome(e.target.value)}
                    maxLength={120}
                    className="w-full rounded-md border border-gold-deep bg-ink p-3 mt-2"
                  />
                </label>
                <Button variant="royal" type="submit">
                  تطبيق
                </Button>
              </form>
            )}
            {panel === "البث" && (
              <Button
                variant="royal"
                onClick={() => {
                  setLive((v) => !v);
                  setPanel("");
                }}
              >
                {live ? "إنهاء المعاينة" : "بدء المعاينة"}
              </Button>
            )}
            {panel === "المقعد" && <p>{guests[seat ?? 0]?.name} · مقعد مشارك</p>}
            {panel === "شارة الغرفة" && (
              <div className="text-center">
                <Crown className="mx-auto h-16 w-16 text-gold" />
                <p>غرفة ملكية · المستوى {m.level}</p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
