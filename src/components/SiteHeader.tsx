"use client";

import { useEffect, useState } from "react";

import { LanguageSwitch } from "./LanguageSwitch";
import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const { t } = useSite();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#process", label: t.nav.process },
    { href: "#area", label: t.nav.area },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-seam bg-black">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:gap-6">
        {/* The name stays in the link's label so voice control can target it. */}
        <a href="#top" title={t.nav.top} className="min-w-0">
          <Wordmark />
        </a>

        <nav aria-label={t.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-6 font-semibold whitespace-nowrap">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-steel hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <PhoneLink className="hidden font-bold whitespace-nowrap hover:text-accent-on-dark xl:block" />
          <LanguageSwitch />
          <a
            href="#estimate"
            className="hidden bg-accent px-4 py-2.5 font-bold whitespace-nowrap text-on-accent hover:bg-accent-hover md:block"
          >
            {t.actions.estimateShort}
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center border border-joint lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label={t.nav.label} hidden={!open} className="border-t border-seam lg:hidden">
        <ul className="px-4 py-2 text-lg font-semibold sm:px-6">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-3" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
