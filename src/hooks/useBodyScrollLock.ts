"use client";

import { useEffect } from "react";

let activeLocks = 0;
let restoreStyles: (() => void) | null = null;

/** Locks page scroll while `locked` is true. Stacks safely across modals. */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const root = document.documentElement;
    const body = document.body;

    if (activeLocks === 0) {
      const originalRootOverflow = root.style.overflow;
      const originalRootOverscroll = root.style.overscrollBehavior;
      const originalBodyOverflow = body.style.overflow;
      const originalBodyOverscroll = body.style.overscrollBehavior;
      const originalBodyTouchAction = body.style.touchAction;

      root.style.overflow = "hidden";
      root.style.overscrollBehavior = "none";
      body.style.overscrollBehavior = "none";
      body.style.touchAction = "none";

      restoreStyles = () => {
        root.style.overflow = originalRootOverflow;
        root.style.overscrollBehavior = originalRootOverscroll;
        body.style.overflow = originalBodyOverflow;
        body.style.overscrollBehavior = originalBodyOverscroll;
        body.style.touchAction = originalBodyTouchAction;
      };
    }

    activeLocks += 1;
    document.body.style.overflow = "hidden";

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        restoreStyles?.();
        restoreStyles = null;
      }
    };
  }, [locked]);
}
