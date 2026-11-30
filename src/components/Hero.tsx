"use client";

import Image from "next/image";

import { measuringPhoto } from "@/data/photos";
import { showsKitchenSlider } from "@/lib/layout";
import { SERVICE_IDS } from "@/lib/prospect";

import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";
import { TapeSlider } from "./TapeSlider";
import { PhoneIcon } from "./icons";

/** The intro names this many of the link's trades, then says "more". */
const MAX_NAMED_TRADES = 3;

export function Hero() {
  const { prospect, place, lang, t } = useSite();
  const { services, license } = prospect;

  // A link that picks its trades must not promise others, so only the full list gets the summary.
  let what = t.hero.allServices;
  if (services.length < SERVICE_IDS.length) {
    const names = services.slice(0, MAX_NAMED_TRADES).map((id) => t.services.items[id].inList);
    if (services.length > MAX_NAMED_TRADES) names.push(t.hero.more);
    const list = new Intl.ListFormat(lang, { type: "conjunction" }).format(names);
    what = list.charAt(0).toUpperCase() + list.slice(1);
  }

  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[5fr_7fr] lg:items-center lg:pt-14 lg:pb-24">
        <div>
          <h1 id="hero-title" className="headline text-5xl min-[360px]:text-6xl sm:text-7xl lg:text-8xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty break-words text-steel sm:text-xl">
            {t.hero.intro(what, place ?? t.yourArea)}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#estimate" className="bg-accent px-6 py-4 text-center text-lg font-bold text-on-accent hover:bg-accent-hover">
              {t.actions.estimate}
            </a>
            <PhoneLink className="flex items-center justify-center gap-2.5 border-2 border-joint px-6 py-3.5 text-lg font-bold hover:border-white">
              <PhoneIcon className="size-5" />
              {prospect.phone}
            </PhoneLink>
          </div>
          {license && <p className="mt-6 font-semibold break-words text-steel">{t.license(license)}</p>}
        </div>

        {showsKitchenSlider(services) ? (
          <TapeSlider />
        ) : (
          <Image
            src={measuringPhoto}
            alt={t.hero.photoAlt}
            priority
            sizes="(min-width: 1024px) 44rem, 100vw"
            className="aspect-[5/4] h-auto w-full object-cover"
          />
        )}
      </div>
    </section>
  );
}
