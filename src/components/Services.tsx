"use client";

import Image from "next/image";

import { servicePhotos } from "@/data/photos";
import { SERVICE_SPANS, type Span } from "@/lib/layout";

import { useSite } from "./SiteProvider";

const spanClass: Record<Span, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};

export function Services() {
  const { prospect, t, pick } = useSite();
  const spans = SERVICE_SPANS[prospect.services.length];
  const single = prospect.services.length === 1;

  return (
    <section id="services" aria-labelledby="services-title" className="bg-graphite py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="services-title" className="headline text-5xl sm:text-6xl">
          {t.services.title}
        </h2>
        {!single && <p className="mt-4 text-lg text-steel">{t.services.intro}</p>}

        <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-6">
          {prospect.services.map((id, index) => {
            const service = t.services.items[id];
            return (
              <li
                key={id}
                className={`gap-4 sm:block sm:max-lg:last:odd:col-span-2 ${spanClass[spans[index]]} ${single ? "" : "grid grid-cols-[6.5rem_minmax(0,1fr)]"}`}
              >
                <Image
                  src={servicePhotos[id]}
                  alt={service.alt}
                  sizes="(min-width: 1024px) 50rem, (min-width: 640px) 50vw, 7rem"
                  className={`w-full object-cover ${single ? "h-64 sm:h-96 lg:h-[34rem]" : "h-full min-h-28 sm:h-64 lg:h-80"}`}
                />
                <div>
                  <h3 className={`headline text-2xl sm:mt-5 sm:text-3xl ${single ? "mt-5" : ""}`}>{service.name}</h3>
                  <p className="mt-1.5 max-w-prose text-pretty text-steel sm:mt-2">{service.detail}</p>
                  <a
                    href="#estimate"
                    onClick={() => pick(id, true)}
                    className="mt-1 inline-block py-1.5 font-bold text-accent-on-dark underline decoration-2 underline-offset-4 hover:text-white sm:mt-2"
                  >
                    {t.services.ask}
                    <span className="sr-only">: {service.name}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
