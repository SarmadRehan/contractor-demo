"use client";

import { useSite } from "./SiteProvider";

export function Faq() {
  const { prospect, t } = useSite();
  const items = [...t.faq.items, { q: t.faq.proofQuestion, a: t.faq.proofAnswer(prospect.license) }];

  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light bg-concrete py-16 text-black sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[5fr_7fr]">
        <h2 id="faq-title" className="headline text-5xl sm:text-6xl">
          {t.faq.title}
        </h2>
        <div className="border-t-2 border-black">
          {items.map((item, index) => (
            // Keyed by position so an open answer stays open when the language changes.
            <details key={index} className="group border-b-2 border-black">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-bold">
                {item.q}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M4 12h16" />
                  <path d="M12 4v16" className="group-open:hidden" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 text-lg leading-relaxed text-pretty break-words text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
