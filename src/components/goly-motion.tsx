import { useEffect, useRef, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useMotionVisibility } from "@/hooks/use-motion-visibility";

/** Observe real route content without remounting forms, rooms, or navigation. */
export function GolyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const content = node.querySelector<HTMLElement>(".goly-home, .goly-page-content, .royal-body");
    const animation =
      !reduced.matches && content?.animate
        ? content.animate(
            [
              { opacity: 0, transform: "translateY(6px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 220, easing: "ease-out" },
          )
        : undefined;
    const sync = () => {
      node.dataset["motionPaused"] = String(document.hidden || reduced.matches);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      animation?.cancel();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [path]);
  return (
    <div ref={root} className="goly-motion">
      {children}
    </div>
  );
}

export function RoomAmbience() {
  const ref = useMotionVisibility<HTMLDivElement>();
  return (
    <div ref={ref} className="goly-room-ambience" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
