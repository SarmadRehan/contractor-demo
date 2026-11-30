"use client";

import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";

export function Contact() {
  const { prospect, t } = useSite();
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-accent bg-accent py-16 text-on-accent sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[7fr_5fr] lg:items-end">
        <div>
          <h2 id="contact-title" className="headline text-6xl sm:text-7xl">
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-xl text-xl text-pretty break-words">{t.contact.body(prospect.name)}</p>
        </div>
        <div>
          <PhoneLink className="headline text-5xl whitespace-nowrap underline decoration-4 underline-offset-8 sm:text-6xl" />
          <div className="mt-8 flex flex-wrap gap-3 text-lg font-bold">
            <a href="#estimate" className="bg-black px-6 py-4 text-white hover:bg-graphite">
              {t.actions.estimate}
            </a>
            <PhoneLink kind="text" className="border-2 border-on-accent px-6 py-3.5">
              {t.actions.text}
            </PhoneLink>
            {prospect.email && (
              <a href={`mailto:${prospect.email}`} className="border-2 border-on-accent px-6 py-3.5">
                {t.actions.email}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
