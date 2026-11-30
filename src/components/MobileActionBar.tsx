"use client";

import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";

/** Thumb-reachable call, estimate and text buttons, shown on small screens only. */
export function MobileActionBar() {
  const { t } = useSite();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1.7fr_1fr] gap-2 border-t border-seam bg-black p-2 text-center text-sm font-bold min-[360px]:text-base md:hidden">
      <PhoneLink className="grid min-h-12 place-items-center border-2 border-joint">{t.actions.call}</PhoneLink>
      <a href="#estimate" className="grid min-h-12 place-items-center bg-accent text-on-accent">
        {t.actions.estimateShort}
      </a>
      <PhoneLink kind="text" className="grid min-h-12 place-items-center border-2 border-joint">
        {t.actions.text}
      </PhoneLink>
    </div>
  );
}
