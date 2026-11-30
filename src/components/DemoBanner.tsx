"use client";

import { useSite } from "./SiteProvider";

/** Shown at the top and bottom of the page, so nobody mistakes the sample for a live business site. */
export function DemoBanner() {
  const { prospect, t } = useSite();
  return (
    <p className="bg-concrete px-4 py-2 text-center text-sm font-semibold text-pretty break-words text-black">
      {t.banner(prospect.named ? prospect.name : null)}
    </p>
  );
}
