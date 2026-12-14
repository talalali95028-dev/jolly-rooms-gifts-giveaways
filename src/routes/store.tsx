import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Coins, ShoppingCart } from "lucide-react";
import { RoyalPage } from "@/components/royal-page";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { coinOffers, storeProducts, pageHead } from "@/lib/goly-pages";
import crown from "@/assets/store-crown.asset.json";

export const Route = createFileRoute("/store")({
  head: () => pageHead("المتجر", "العملات وهدايا جولي الفاخرة وبطاقات VIP."),
  component: StorePage,
});
function StorePage() {
  const [selected, setSelected] = useState<string>("small");
  const [open, setOpen] = useState(false);
  const offer = coinOffers.find((o) => o.id === selected);
  const product = storeProducts.find((p) => p.id === selected);
  const price = offer?.price ?? product?.price ?? 0.99;
  const name = offer ? `${offer.coins.toLocaleString("en-US")} عملة` : product?.name;
  return (
    <RoyalPage title="المتجر" store>
      <img src={crown.url} alt="تاج وهدايا ذهبية" className="royal-crown-banner" />
      <h2 className="royal-store-title">المتجر</h2>
      <div className="flex items-center justify-center gap-2 text-sm font-bold">
        <span className="text-royal-text">احصل على المزيد من العملات</span>
        <Coins className="text-gold h-6 w-6" />
        <strong className="text-ink text-3xl" dir="ltr">
          {offer?.coins.toLocaleString("en-US") ?? "550"}
        </strong>
      </div>
      <div className="royal-tabs my-4">
        {coinOffers.map((o) => (
          <Button
            key={o.id}
            variant={selected === o.id ? "royalRed" : "royal"}
            aria-pressed={selected === o.id}
            onClick={() => setSelected(o.id)}
          >
            <span dir="ltr">${o.price.toFixed(2)}</span>
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {storeProducts.map((p) => (
          <Button
            key={p.id}
            variant="ghost"
            className="royal-product h-auto block whitespace-normal"
            aria-pressed={selected === p.id}
            onClick={() => setSelected(p.id)}
          >
            <span className="royal-bonus" dir="ltr">
              +{p.bonus}%
            </span>
            <img src={p.image} alt={p.name} />
            <span className="block text-xs mt-1">{p.name}</span>
            <span className="royal-price" dir="ltr">
              ${p.price.toFixed(2)}
            </span>
          </Button>
        ))}
      </div>
      <Button variant="royal" className="mt-4 w-full h-14 text-base" onClick={() => setOpen(true)}>
        <ShoppingCart />
        <span>
          <span className="block" dir="ltr">
            ${price.toFixed(2)}
          </span>
          شراء الآن
        </span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="royal-dialog max-w-sm">
          <DialogTitle>طلب شراء {name}</DialogTitle>
          <DialogDescription className="text-royal-text">
            السعر: <span dir="ltr">${price.toFixed(2)}</span>
            <br />
            الدفع غير متاح حالياً، ولن يتم خصم أي مبلغ.
          </DialogDescription>
          <Button variant="royal" onClick={() => setOpen(false)}>
            العودة للمتجر
          </Button>
        </DialogContent>
      </Dialog>
    </RoyalPage>
  );
}
