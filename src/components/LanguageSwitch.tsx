"use client";

import type { Lang } from "@/lib/prospect";

import { useSite } from "./SiteProvider";

const languages: { id: Lang; short: string; name: string }[] = [
  { id: "en", short: "EN", name: "English" },
  { id: "es", short: "ES", name: "Español" },
];

export function LanguageSwitch() {
  const { lang, setLang, t } = useSite();
  return (
    <div role="group" aria-label={t.nav.language} className="flex shrink-0 border border-joint">
      {languages.map((option) => (
        <button
          key={option.id}
          type="button"
          lang={option.id}
          aria-label={option.name}
          aria-pressed={lang === option.id}
          onClick={() => setLang(option.id)}
          className="h-11 w-10 text-sm font-bold text-steel hover:text-white aria-pressed:bg-white aria-pressed:text-black"
        >
          {option.short}
        </button>
      ))}
    </div>
  );
}
