"use client";

import { useSite } from "./SiteProvider";

/** A city map when the link names a city (a city search, so no business card shows); otherwise text only. */
export function ServiceArea() {
  const { prospect, place, lang, t } = useSite();

  return (
    <section id="area" aria-labelledby="area-title" className="bg-graphite py-16 sm:py-24">
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-10 px-4 sm:px-6 ${place ? "lg:grid-cols-[5fr_7fr] lg:items-center" : ""}`}
      >
        <div>
          <h2 id="area-title" className="headline text-5xl break-words sm:text-6xl">
            {t.area.title(prospect.city)}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty break-words text-steel">{t.area.body(place)}</p>
          {prospect.areas.length > 0 && (
            <ul aria-label={t.area.list} className="mt-7 flex flex-wrap gap-2">
              {prospect.areas.map((area) => (
                <li key={area} className="max-w-full border border-joint px-3.5 py-2 font-semibold break-words">
                  {area}
                </li>
              ))}
            </ul>
          )}
        </div>

        {place && (
          <iframe
            title={t.area.map(place)}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`${place}, USA`)}&z=10&hl=${lang}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full lg:aspect-[16/10]"
          />
        )}
      </div>
    </section>
  );
}
