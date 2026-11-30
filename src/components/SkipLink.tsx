"use client";

import { useSite } from "./SiteProvider";

export function SkipLink() {
  const { t } = useSite();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-black"
    >
      {t.skip}
    </a>
  );
}
