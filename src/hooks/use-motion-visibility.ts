import { useEffect, useRef } from "react";

// Each owner observes only after its own hydration, never from a parent of a suspended route.
export function useMotionVisibility<T extends HTMLElement>(selector?: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset["motionVisible"] = String(entry.isIntersecting);
      }
    });
    if (selector) node.querySelectorAll(selector).forEach((target) => observer.observe(target));
    else observer.observe(node);
    return () => observer.disconnect();
  }, [selector]);
  return ref;
}
