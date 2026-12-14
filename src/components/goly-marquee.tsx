import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const text = "غرف مباشرة • لحظات • هدايا ملكية • مجتمع GOLY";

export function GolyMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="goly-marquee" dir="rtl" data-paused={paused}>
      <span className="sr-only">{text}</span>
      <div className="goly-marquee-window">
        <div className="goly-marquee-track" aria-hidden="true">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="goly-marquee-pause"
        aria-label={paused ? "تشغيل الشريط" : "إيقاف الشريط مؤقتاً"}
        aria-pressed={paused}
        title={paused ? "تشغيل الشريط" : "إيقاف الشريط مؤقتاً"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play /> : <Pause />}
      </Button>
    </div>
  );
}
