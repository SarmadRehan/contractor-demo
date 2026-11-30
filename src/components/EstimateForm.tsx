"use client";

import { useId, useRef, useState } from "react";

import type { Copy } from "@/data/copy";
import type { ServiceId } from "@/lib/prospect";

import { PhoneLink } from "./PhoneLink";
import { useSite } from "./SiteProvider";
import { CheckIcon } from "./icons";

type Property = keyof Copy["form"]["properties"];
type Timing = keyof Copy["form"]["timings"];

const PROPERTIES: Property[] = ["house", "apartment", "business"];
const TIMINGS: Timing[] = ["soon", "months", "planning"];

/** What the visitor entered, kept as ids so the panel follows a language change. */
type Request = {
  jobs: ServiceId[];
  property: Property;
  timing: Timing;
  /** ZIP, name, phone and notes, exactly as typed; blanks left out. */
  typed: string[];
};

const fieldClass =
  "mt-2 block w-full border-2 border-joint bg-white px-3.5 py-3 text-base text-black placeholder:text-slate focus:border-black";
const labelClass = "font-bold";
const optionClass =
  "relative flex min-h-11 cursor-pointer items-center border-2 border-joint px-3.5 py-2 font-semibold hover:border-black has-checked:border-black has-checked:bg-black has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-on-light";
/** Covers its label, invisible: the whole chip is the control, and browser messages point at it. */
const optionInputClass = "absolute inset-0 size-full cursor-pointer opacity-0";

type ChoiceProps<T extends string> = {
  legend: string;
  name: string;
  options: readonly T[];
  labels: Record<T, string>;
};

function Choice<T extends string>({ legend, name, options, labels }: ChoiceProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className={optionClass}>
            <input type="radio" name={name} value={option} required className={optionInputClass} />
            {labels[option]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Demo estimate form. It has no action and makes no network request: submitting only opens a panel
 * that says nothing was sent and lists what the business would have received.
 */
export function EstimateForm() {
  const { prospect, t, picked, pick } = useSite();
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const jobsRef = useRef<HTMLFieldSetElement>(null);
  const [request, setRequest] = useState<Request | null>(null);
  const [triedWithoutJob, setTriedWithoutJob] = useState(false);
  const showJobError = triedWithoutJob && picked.length === 0;

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // The browser has already checked the required fields when this fires; nothing is sent anywhere.
    event.preventDefault();
    if (picked.length === 0) {
      setTriedWithoutJob(true);
      jobsRef.current?.querySelector("input")?.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    const property = PROPERTIES.find((option) => option === data.get("property"));
    const timing = TIMINGS.find((option) => option === data.get("timing"));
    if (!property || !timing) return;
    setRequest({
      jobs: picked,
      property,
      timing,
      typed: ["zip", "name", "phone", "notes"].map((field) => String(data.get(field) ?? "").trim()).filter(Boolean),
    });
    dialogRef.current?.showModal();
  };

  return (
    <section id="estimate" aria-labelledby="estimate-title" className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 gap-y-10 px-4 sm:px-6 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 id="estimate-title" className="headline text-5xl sm:text-6xl">
            {t.form.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-steel">{t.form.intro}</p>
          <p className="mt-8 text-lg font-semibold">{t.form.photos}</p>
          <PhoneLink
            kind="text"
            className="headline mt-2 inline-block text-4xl text-accent-on-dark underline decoration-2 underline-offset-8 hover:text-white"
          />
        </div>

        <form onSubmit={onSubmit} className="on-light grid grid-cols-1 gap-6 bg-white p-5 text-black sm:p-8">
          {prospect.services.length > 1 && (
            <fieldset
              ref={jobsRef}
              className="min-w-0"
              aria-describedby={`${id}-jobs-hint${showJobError ? ` ${id}-jobs-error` : ""}`}
            >
              <legend className={labelClass}>{t.form.work}</legend>
              <p id={`${id}-jobs-hint`} className="text-slate">
                {t.form.workHint}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {prospect.services.map((service) => (
                  <label key={service} className={optionClass}>
                    <input
                      type="checkbox"
                      checked={picked.includes(service)}
                      onChange={(event) => pick(service, event.target.checked)}
                      className={optionInputClass}
                    />
                    {t.services.items[service].name}
                  </label>
                ))}
              </div>
              <p id={`${id}-jobs-error`} role="alert" className="font-semibold text-red-700">
                {showJobError && <span className="mt-2 block">{t.form.workError}</span>}
              </p>
            </fieldset>
          )}

          <Choice legend={t.form.property} name="property" options={PROPERTIES} labels={t.form.properties} />
          <Choice legend={t.form.timing} name="timing" options={TIMINGS} labels={t.form.timings} />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={labelClass}>
                {t.form.name}
              </label>
              <input id={`${id}-name`} name="name" required autoComplete="name" maxLength={80} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={labelClass}>
                {t.form.phone}
              </label>
              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9+\(\)\-. ]{10,20}"
                title={t.form.phoneTitle}
                maxLength={20}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor={`${id}-zip`} className={labelClass}>
                {t.form.zip}
              </label>
              <input
                id={`${id}-zip`}
                name="zip"
                required
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]{5}"
                title={t.form.zipTitle}
                maxLength={5}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${id}-notes`} className={labelClass}>
              {t.form.notes}
            </label>
            <textarea
              id={`${id}-notes`}
              name="notes"
              rows={3}
              maxLength={600}
              placeholder={t.form.notesPlaceholder}
              className={fieldClass}
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-accent px-6 py-4 text-lg font-bold text-on-accent hover:bg-accent-hover"
            >
              {t.actions.estimate}
            </button>
            <p className="mt-3 text-slate">{t.form.demoNote}</p>
          </div>
        </form>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-dialog-title`}
        className="on-light m-auto w-[calc(100%-2rem)] max-w-lg bg-white p-6 text-black backdrop:bg-black/80 sm:p-8"
        onClick={(event) => {
          // Clicks on the backdrop land on the <dialog> itself; its padding does too, so check the box.
          const box = event.currentTarget.getBoundingClientRect();
          const inside =
            event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
          // Keyboard clicks on the buttons report 0,0, so only close for the dialog element itself.
          if (event.target === event.currentTarget && !inside) event.currentTarget.close();
        }}
      >
        <h2 id={`${id}-dialog-title`} className="headline text-4xl">
          {t.dialog.title}
        </h2>
        <p className="mt-3 text-lg break-words text-slate">{t.dialog.body(prospect.name)}</p>
        {request && (
          <ul className="mt-4 space-y-2 bg-concrete p-4">
            {[
              request.jobs.map((job) => t.services.items[job].name).join(", "),
              t.form.properties[request.property],
              t.form.timings[request.timing],
              ...request.typed,
            ].map((entry, index) => (
              <li key={index} className="flex gap-2.5">
                <CheckIcon className="mt-0.5 size-5 shrink-0" />
                <span className="min-w-0 break-words">{entry}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 font-bold">{t.dialog.reach}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <PhoneLink className="flex-1 bg-black px-5 py-3 text-center font-bold text-white">{t.actions.call}</PhoneLink>
          <PhoneLink kind="text" className="flex-1 border-2 border-joint px-5 py-2.5 text-center font-bold hover:border-black">
            {t.actions.text}
          </PhoneLink>
          {prospect.email && (
            <a
              href={`mailto:${prospect.email}`}
              className="flex-1 border-2 border-joint px-5 py-2.5 text-center font-bold hover:border-black"
            >
              {t.actions.email}
            </a>
          )}
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="mt-4 py-2 font-bold underline underline-offset-4"
        >
          {t.actions.close}
        </button>
      </dialog>
    </section>
  );
}
