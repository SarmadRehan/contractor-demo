"use client";

import { useEffect, useRef, useState } from "react";

import { KitchenAfter, KitchenBefore } from "./KitchenScenes";
import { useSite } from "./SiteProvider";

// The hook stays clear of both edges, so the grip can always be grabbed again.
const MIN = 6;
const MAX = 90;
const START = 84;
const REST = 42;
const INCHES = Array.from({ length: 40 }, (_, index) => index + 1);

/**
 * Before/after slider: a tape measure whose case sits at the right edge. Pulling the hook left draws
 * out the tape and uncovers the remodeled kitchen. Dragging works anywhere on the drawing (vertical
 * swipes still scroll the page); the hidden range input provides the keyboard and screen-reader control.
 */
export function TapeSlider() {
  const { t } = useSite();
  const frameRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(START);
  const [intro, setIntro] = useState(true);

  // One opening pull, so people can see that the tape moves. CSS skips it for reduced motion.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setCut(REST));
    return () => cancelAnimationFrame(frame);
  }, []);

  const moveTo = (value: number) => {
    setIntro(false);
    setCut(Math.min(MAX, Math.max(MIN, value)));
  };

  const moveToPointer = (clientX: number) => {
    const frame = frameRef.current?.getBoundingClientRect();
    if (frame) moveTo(((clientX - frame.left) / frame.width) * 100);
  };

  const remodeled = Math.round(((MAX - cut) / (MAX - MIN)) * 100);

  return (
    <figure>
      <div
        ref={frameRef}
        style={{ "--cut": `${cut}%` } as React.CSSProperties}
        className={`group relative cursor-ew-resize touch-pan-y select-none ${intro ? "tape-intro" : ""}`}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          moveToPointer(event.clientX);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) moveToPointer(event.clientX);
        }}
      >
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={2}
          value={Math.round(cut)}
          aria-label={t.slider.label}
          aria-valuetext={t.slider.value(remodeled)}
          onChange={(event) => moveTo(Number(event.target.value))}
          className="peer sr-only"
        />

        <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[25/16]">
          <KitchenAfter title={t.slider.afterAlt} className="absolute inset-0 size-full" />
          <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--cut)) 0 0)" }}>
            <KitchenBefore title={t.slider.beforeAlt} className="size-full" />
            <span className="absolute left-3 top-3 bg-black px-2.5 py-1 text-sm font-semibold text-white">{t.slider.before}</span>
          </div>
          <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 var(--cut))" }}>
            <span className="absolute right-3 top-3 bg-accent px-2.5 py-1 text-sm font-semibold text-on-accent">
              {t.slider.after}
            </span>
          </div>
        </div>

        {/* Cut line and grip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -ml-0.5 w-1 bg-accent peer-focus-visible:outline-3 peer-focus-visible:outline-white"
          style={{ left: "var(--cut)" }}
        >
          <span className="absolute left-1/2 top-[42%] grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-black bg-accent text-on-accent">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>

        {/* Tape: zero is at the hook, so more inches leave the case as it's pulled */}
        <div aria-hidden="true" className="relative h-14 overflow-hidden bg-graphite">
          <div className="tape-blade absolute inset-y-2 right-0 overflow-hidden" style={{ left: "var(--cut)" }}>
            <div className="flex text-sm font-bold leading-none text-on-accent">
              {INCHES.map((inch) => (
                <span key={inch} className="w-10 shrink-0 pr-1 pt-1 text-right tabular-nums">
                  {inch}
                </span>
              ))}
            </div>
          </div>
          <div className="absolute inset-y-1 w-1.5 bg-steel" style={{ left: "var(--cut)" }} />
          <div className="absolute inset-y-0 right-0 grid w-14 place-items-center rounded-l-xl border-l-4 border-black bg-seam">
            <span className="size-6 rounded-full border-4 border-accent" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-steel">
        <span className="font-semibold text-white">{t.slider.hint}</span>
        <span>{t.slider.note}</span>
      </figcaption>
    </figure>
  );
}
