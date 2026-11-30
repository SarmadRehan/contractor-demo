"use client";

import { useSite } from "./SiteProvider";

type PhoneLinkProps = {
  className?: string;
  /** "call" dials, "text" opens a new text message. */
  kind?: "call" | "text";
  /** Defaults to the phone number. */
  children?: React.ReactNode;
};

export function PhoneLink({ className, kind = "call", children }: PhoneLinkProps) {
  const { prospect } = useSite();
  return (
    <a href={`${kind === "call" ? "tel" : "sms"}:${prospect.phoneHref}`} className={className}>
      {children ?? prospect.phone}
    </a>
  );
}
