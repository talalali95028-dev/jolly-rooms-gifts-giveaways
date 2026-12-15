import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMotionVisibility } from "@/hooks/use-motion-visibility";

const text = "غرف مباشرة • لحظات • هدايا ملكية • مجتمع GOLY";

export function GolyMarquee() {
  const ref = useMotionVisibility<HTMLDivElement>();
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  return (
    <div ref={ref} className="goly-marquee" dir="rtl" data-paused={paused} data-manual={manual}>
      <span className="sr-only">{text}</span>
      <div
        className="goly-marquee-window"
        tabIndex={0}
        role="region"
        aria-label={text}
        onPointerDown={() => setManual(true)}
        onKeyDown={(event) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) setManual(true);
        }}
      >
        <div className="goly-marquee-track" aria-hidden="true">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="goly-marquee-pause"
        aria-label={paused || manual ? "تشغيل الشريط" : "إيقاف الشريط مؤقتاً"}
        aria-pressed={paused || manual}
        title={paused || manual ? "تشغيل الشريط" : "إيقاف الشريط مؤقتاً"}
        onClick={() => {
          if (manual) {
            setManual(false);
            setPaused(false);
          } else setPaused((value) => !value);
        }}
      >
        {paused || manual ? <Play /> : <Pause />}
      </Button>
    </div>
  );
}
