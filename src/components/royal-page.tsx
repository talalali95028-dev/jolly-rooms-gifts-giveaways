import { Link } from "@tanstack/react-router";
import { ChevronRight, Crown, Store } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function RoyalPage({
  title,
  store = false,
  children,
}: {
  title: string;
  store?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="royal-page" dir="rtl">
      <main className={`royal-phone ${store ? "royal-store" : ""}`}>
        <header className="royal-header">
          <Button asChild variant="royalOutline" size="icon" title="الرئيسية">
            <Link to="/">
              <ChevronRight />
            </Link>
          </Button>
          <h1>
            {store ? (
              "جولي"
            ) : (
              <>
                <Crown className="mx-auto mb-1 h-8 w-8" />
                {title}
              </>
            )}
          </h1>
          <Button asChild variant="royalOutline" size="icon" title={store ? "حسابي" : "المتجر"}>
            <Link to={store ? "/me" : "/store"}>{store ? <Crown /> : <Store />}</Link>
          </Button>
        </header>
        <div className="royal-body">{children}</div>
      </main>
    </div>
  );
}
