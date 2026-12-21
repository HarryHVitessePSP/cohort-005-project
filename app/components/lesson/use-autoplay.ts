import { useState, useEffect, useCallback } from "react";

const AUTOPLAY_KEY = "cadence-autoplay";

export function useAutoplay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(AUTOPLAY_KEY) === "true");
    } catch {
      /* Autoplay is a nicety: storage blocked (private mode, quota) leaves it off. */
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(AUTOPLAY_KEY, String(next));
      } catch {
        /* Storage blocked: the toggle still works for this visit. */
      }
      return next;
    });
  }, []);

  return [enabled, toggle] as const;
}
