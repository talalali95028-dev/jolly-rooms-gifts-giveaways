import { useEffect, useRef, useState } from "react";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const SESSION_KEY = "goly-ultra-intro-seen";

export function GolyIntro() {
  const [open, setOpen] = useState(false);
  const eligible = useRef<boolean | null>(null);

  useEffect(() => {
    // Storage and motion preferences are read only after the SSR render.
    if (eligible.current === null) {
      eligible.current = false;
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
        sessionStorage.setItem(SESSION_KEY, "1");
        eligible.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch {
        // A blocked storage policy must never block entry to the application.
        return;
      }
    }
    if (!eligible.current) return;
    setOpen(true);
    const timer = window.setTimeout(() => setOpen(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen} modal={false}>
      <DialogContent
        className="goly-intro"
        dir="rtl"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <div className="goly-intro-particles" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <Crown className="goly-intro-crown" aria-hidden="true" />
        <DialogTitle className="goly-intro-name">GOLY</DialogTitle>
        <DialogDescription className="text-gold text-lg">جولي</DialogDescription>
        <Button variant="royalOutline" onClick={() => setOpen(false)}>
          تخطي
        </Button>
      </DialogContent>
    </Dialog>
  );
}
