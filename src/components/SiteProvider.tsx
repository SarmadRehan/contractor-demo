"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { copy, type Copy } from "@/data/copy";
import { accentCssVariables, accentTokens } from "@/lib/color";
import { DEFAULT_PROSPECT, parseProspect, placeLabel, type Lang, type Prospect, type ServiceId } from "@/lib/prospect";

type Site = {
  prospect: Prospect;
  /** "Houston, TX", or null when the link has no city. */
  place: string | null;
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Page text in the current language. */
  t: Copy;
  /** Jobs picked for the estimate, from the service cards or the form. */
  picked: ServiceId[];
  pick: (service: ServiceId, on: boolean) => void;
};

const SiteContext = createContext<Site | null>(null);

// The query string never changes after load, so parse it once and hand React a stable object.
let cached: { search: string; prospect: Prospect } | null = null;
function readProspect(): Prospect {
  const search = window.location.search;
  if (cached?.search !== search) cached = { search, prospect: parseProspect(search) };
  return cached.prospect;
}
const subscribe = () => () => {};

/**
 * The static export is prerendered with the sample details in English; on the client this swaps in
 * the link's settings. React hydrates with the server snapshot first, so there is no mismatch, then
 * re-renders once with the parsed values.
 */
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const prospect = useSyncExternalStore(subscribe, readProspect, () => DEFAULT_PROSPECT);
  const [chosenLang, setLang] = useState<Lang | null>(null);
  const [chosenJobs, setChosenJobs] = useState<ServiceId[]>([]);

  const lang = chosenLang ?? prospect.lang;
  const place = placeLabel(prospect);
  const t = copy[lang];

  const pick = useCallback((service: ServiceId, on: boolean) => {
    setChosenJobs((current) => {
      const others = current.filter((id) => id !== service);
      return on ? [...others, service] : others;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (prospect.color) {
      for (const [name, value] of Object.entries(accentCssVariables(accentTokens(prospect.color)))) {
        root.style.setProperty(name, value);
      }
    }
    root.classList.remove("p-pending");
  }, [prospect]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const site = useMemo<Site>(
    () => ({
      prospect,
      place,
      lang,
      setLang,
      t,
      // A single-trade business has nothing to choose, so its one job is always picked.
      picked: prospect.services.length === 1 ? prospect.services : prospect.services.filter((id) => chosenJobs.includes(id)),
      pick,
    }),
    [prospect, place, lang, t, chosenJobs, pick],
  );

  return (
    <SiteContext.Provider value={site}>
      {/* React hoists this into <head>; layout metadata has no title so Next can't overwrite it after hydration. */}
      <title>{`${prospect.name} | ${t.pageTitle(place)}`}</title>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside SiteProvider");
  return site;
}
