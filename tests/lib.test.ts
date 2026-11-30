// Run with `npm test`: bundles this file with esbuild and runs it on Node's built-in test runner.
import assert from "node:assert/strict";
import { test } from "node:test";

import { copy } from "../src/data/copy";
import { accentTokens, BLACK, CONCRETE, contrastRatio, DEFAULT_ACCENT, GRAPHITE, hexToRgb } from "../src/lib/color";
import { SERVICE_SPANS, showsKitchenSlider } from "../src/lib/layout";
import { DEFAULT_PROSPECT, parseProspect, placeLabel, SERVICE_IDS } from "../src/lib/prospect";

test("no settings gives the sample: every trade, English, no license", () => {
  assert.deepEqual(parseProspect(""), DEFAULT_PROSPECT);
  assert.equal(DEFAULT_PROSPECT.name, "Your Contracting Co.");
  assert.equal(DEFAULT_PROSPECT.phone, "(555) 555-0123");
  assert.equal(DEFAULT_PROSPECT.license, null);
  assert.deepEqual(DEFAULT_PROSPECT.services, [...SERVICE_IDS]);
});

test("full link is parsed and normalised", () => {
  const p = parseProspect(
    "?name=Oak+%26+Iron&city=Houston&state=tx&phone=%2B1+(713)+555-0100&email=Hi@Oak.com&color=%23F97316&areas=Katy,Spring,katy&license=TECL+12345&lang=ES",
  );
  assert.equal(p.name, "Oak & Iron");
  assert.equal(placeLabel(p), "Houston, TX");
  assert.equal(p.phone, "(713) 555-0100");
  assert.equal(p.phoneHref, "+17135550100");
  assert.equal(p.email, "hi@oak.com");
  assert.equal(p.color, "f97316");
  assert.deepEqual(p.areas, ["Katy", "Spring"]);
  assert.equal(p.license, "TECL 12345");
  assert.equal(p.lang, "es");
});

test("services keep the link's order, drop unknown ids and repeats, and are never empty", () => {
  assert.deepEqual(parseProspect("?services=roofing,%20Kitchen,nope,roofing").services, ["roofing", "kitchen"]);
  assert.deepEqual(parseProspect("?services=electrical").services, ["electrical"]);
  assert.deepEqual(parseProspect("?services=nope,__proto__").services, [...SERVICE_IDS]);
  assert.deepEqual(parseProspect("?services=").services, [...SERVICE_IDS]);
});

test("hostile or malformed values are dropped or neutralised", () => {
  const p = parseProspect(
    "?name=%3Cscript%3Ealert(1)%3C/script%3E%0Atest&phone=123&email=a@b&color=red&state=ZZ&city=%20&lang=fr&license=%E2%80%AE%20",
  );
  // Kept as plain text (React escapes it); control characters collapse to spaces.
  assert.equal(p.name, "<script>alert(1)</script> test");
  assert.equal(p.phone, DEFAULT_PROSPECT.phone);
  assert.equal(p.email, null);
  assert.equal(p.color, null);
  assert.equal(p.state, null);
  assert.equal(p.city, null);
  assert.equal(p.license, null);
  assert.equal(p.lang, "en");
});

test("long values are capped", () => {
  const p = parseProspect(`?name=${"A".repeat(200)}&license=${"9".repeat(200)}`);
  assert.equal(p.name.length, 48);
  assert.equal(p.license?.length, 40);
});

test("derived colors reach their contrast targets for any accent", () => {
  for (const hex of ["e0a82e", "000000", "ffffff", "1e3a8a", "e11d48", "f97316", "7f1d1d", "16a34a", "767676", "ffff00"]) {
    const t = accentTokens(hex);
    const on = hexToRgb(t.onAccent);
    assert.ok(contrastRatio(hexToRgb(t.accent), BLACK) >= 3, `${hex}: accent on black`);
    assert.ok(contrastRatio(hexToRgb(t.accent), on) >= 4.5, `${hex}: text on accent`);
    assert.ok(contrastRatio(hexToRgb(t.accentHover), on) >= 4.5, `${hex}: text on hover`);
    assert.ok(contrastRatio(hexToRgb(t.accentOnDark), GRAPHITE) >= 4.5, `${hex}: accent text on graphite`);
    assert.ok(contrastRatio(hexToRgb(t.accentOnLight), CONCRETE) >= 4.5, `${hex}: accent text on concrete`);
  }
});

test("globals.css defaults match accentTokens(DEFAULT_ACCENT)", () => {
  assert.deepEqual(accentTokens(DEFAULT_ACCENT), {
    accent: "#e0a82e",
    accentHover: "#e6b958",
    onAccent: "#000000",
    accentOnDark: "#e0a82e",
    accentOnLight: "#82611b",
  });
});

test("English and Spanish cover the same content, with no blank text", () => {
  const shape = (value: unknown): unknown => {
    if (typeof value === "string") {
      assert.notEqual(value.trim(), "");
      return "text";
    }
    if (typeof value === "function") return `fn${value.length}`;
    if (Array.isArray(value)) return value.map(shape);
    return Object.fromEntries(Object.entries(value as object).map(([key, entry]) => [key, shape(entry)]));
  };
  assert.deepEqual(shape(copy.es), shape(copy.en));
});

test("the services grid fills whole rows for any number of trades", () => {
  for (let count = 1; count <= SERVICE_IDS.length; count++) {
    const spans = SERVICE_SPANS[count];
    assert.equal(spans.length, count);
    let row = 0;
    for (const span of spans) {
      row += span;
      assert.ok(row <= 6, `${count} trades: a row overflows`);
      if (row === 6) row = 0;
    }
    assert.equal(row, 0, `${count} trades: the last row has a hole`);
  }
});

test("the kitchen slider only shows for businesses that do kitchens", () => {
  assert.equal(showsKitchenSlider(parseProspect("").services), true);
  assert.equal(showsKitchenSlider(parseProspect("?services=electrical").services), false);
});
