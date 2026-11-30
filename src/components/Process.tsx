"use client";

import { useSite } from "./SiteProvider";

/** A real sequence, so the steps are numbered. */
export function Process() {
  const { t } = useSite();
  return (
    <section id="process" aria-labelledby="process-title" className="on-light bg-concrete py-16 text-black sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="process-title" className="headline max-w-3xl text-5xl sm:text-6xl">
          {t.process.title}
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 lg:block">
              <span aria-hidden="true" className="headline text-5xl text-accent-on-light lg:text-7xl">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold lg:mt-4">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-pretty text-slate">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
