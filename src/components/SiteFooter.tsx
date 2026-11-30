"use client";

import { DemoBanner } from "./DemoBanner";
import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const { prospect, place, t } = useSite();
  const linkClass = "inline-block py-1.5 hover:text-white hover:underline";

  return (
    // Bottom padding keeps the demo banner clear of the fixed phone action bar.
    <footer className="pb-20 md:pb-0">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 text-steel sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="text-white">
            <Wordmark />
          </div>
          <p className="mt-4 break-words">{t.pageTitle(place)}</p>
          {prospect.license && <p className="mt-1 break-words">{t.license(prospect.license)}</p>}
        </div>
        <nav aria-label={t.footer.label}>
          <ul className="font-semibold">
            <li><a href="#services" className={linkClass}>{t.nav.services}</a></li>
            <li><a href="#process" className={linkClass}>{t.nav.process}</a></li>
            <li><a href="#faq" className={linkClass}>{t.nav.faq}</a></li>
          </ul>
        </nav>
        <ul className="font-semibold">
          <li><PhoneLink className={linkClass} /></li>
          {prospect.email && (
            <li><a href={`mailto:${prospect.email}`} className={`${linkClass} break-all`}>{prospect.email}</a></li>
          )}
          <li><a href="#estimate" className={linkClass}>{t.actions.estimateShort}</a></li>
        </ul>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-steel sm:px-6">{t.footer.photos}</p>
      <DemoBanner />
    </footer>
  );
}
