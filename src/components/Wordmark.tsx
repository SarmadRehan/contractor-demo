"use client";

import { useSite } from "./SiteProvider";
import { RoofIcon } from "./icons";

/** Typeset name with the roof mark; long names wrap to a second line. */
export function Wordmark() {
  const { prospect } = useSite();
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <RoofIcon className="size-9 shrink-0 text-accent" />
      <span className="headline line-clamp-2 min-w-0 text-xl break-words sm:text-2xl">{prospect.name}</span>
    </span>
  );
}
