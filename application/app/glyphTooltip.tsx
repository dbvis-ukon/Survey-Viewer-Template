"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * One tooltip shared by all elements with a `data-tip` attribute. The table
 * shows more than a thousand glyphs, and a tooltip component for each of them
 * made every update of the table slow.
 */
export default function GlyphTooltip() {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const tooltip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = (e: Event) => {
      // On touch devices, tapping a row opens the details instead
      if ((e as PointerEvent).pointerType === "touch") return;
      setTarget((e.target as Element).closest<HTMLElement>("[data-tip]"));
    };
    const hide = () => setTarget(null);

    document.addEventListener("pointerover", show);
    document.addEventListener("pointerdown", hide);
    document.addEventListener("focusin", show);
    document.addEventListener("scroll", hide, true);

    return () => {
      document.removeEventListener("pointerover", show);
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("focusin", show);
      document.removeEventListener("scroll", hide, true);
    };
  }, []);

  useLayoutEffect(() => {
    const el = tooltip.current;

    if (!target || !el) return;

    const anchor = target.getBoundingClientRect();
    const left = anchor.left + anchor.width / 2 - el.offsetWidth / 2;
    const above = anchor.top - el.offsetHeight - 6;

    el.style.left = `${Math.max(8, Math.min(left, window.innerWidth - el.offsetWidth - 8))}px`;
    el.style.top = `${above > 8 ? above : anchor.bottom + 6}px`;
  }, [target]);

  if (!target?.isConnected) return null;

  return (
    <div
      ref={tooltip}
      className="tooltip pointer-events-none fixed z-[150] w-max"
      role="tooltip"
    >
      {target.dataset.tip}
    </div>
  );
}
