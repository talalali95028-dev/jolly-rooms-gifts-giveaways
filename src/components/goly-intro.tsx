import { useEffect, useRef, useState, type ReactNode } from "react";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const SESSION_KEY = "goly-ultra-intro-seen";

export function GolyIntro({ children }: { children?: ReactNode }) {
  // The opaque SSR gate prevents a home-screen flash before storage is checked.
  const [phase, setPhase] = useState<"checking" | "open" | "leaving" | "done">("checking");
  const eligible = useRef<boolean | null>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Storage and motion preferences are read only after the SSR render.
    if (eligible.current === null) {
      eligible.current = false;
      try {
        if (!sessionStorage.getItem(SESSION_KEY)) {
          sessionStorage.setItem(SESSION_KEY, "1");
          eligible.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }
      } catch {
        // A blocked storage policy must never block entry to the application.
        eligible.current = false;
      }
    }
    if (!eligible.current) {
      setPhase("done");
      return;
    }
    setPhase("open");
    const reveal = window.setTimeout(() => setPhase("leaving"), 1000);
    const timer = window.setTimeout(() => setPhase("done"), 1200);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(timer);
    };
  }, []);

  const active = phase !== "done";
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    skip.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, [active]);

  return (
    <>
      <div
        className="goly-launch-content"
        hidden={phase === "checking" || phase === "open"}
        inert={phase === "open" || phase === "leaving"}
      >
        {children}
      </div>
      {active && (
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="goly-intro-title"
          className="goly-intro"
          data-phase={phase}
          dir="rtl"
          onKeyDown={(event) => {
            if (event.key === "Escape") setPhase("done");
            if (event.key === "Tab") {
              event.preventDefault();
              skip.current?.focus();
            }
          }}
        >
          <div className="goly-intro-particles" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="goly-intro-brand">
            <Crown className="goly-intro-crown" aria-hidden="true" />
            <h1 id="goly-intro-title" className="goly-intro-name">
              GOLY
            </h1>
            <p className="text-gold text-lg">جولي</p>
          </div>
          <Button
            ref={skip}
            className="goly-intro-skip"
            variant="royalOutline"
            onClick={() => setPhase("done")}
          >
            تخطي
          </Button>
        </section>
      )}
      <noscript>
        <style>{`.goly-intro{display:none!important} .goly-launch-content[hidden]{display:block!important}`}</style>
      </noscript>
    </>
  );
}
