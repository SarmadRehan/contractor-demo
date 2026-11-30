/**
 * Derives the page's accent tokens from one color, so a prospect's own color (from `?color=`) can
 * drop into the black theme without breaking contrast: the fill stays visible on black, text on the
 * fill is black or white (whichever reads better), and accent-colored text is lightened for the dark
 * sections or darkened for the concrete ones until it reaches WCAG AA (4.5:1).
 */

/** Tape-measure gold. */
export const DEFAULT_ACCENT = "e0a82e";

export type AccentTokens = {
  /** Buttons, the tape measure and the contact band. At least 3:1 against black. */
  accent: string;
  /** Hover shade of `accent`, moved away from `onAccent` so its text only gains contrast. */
  accentHover: string;
  /** Text and icons on `accent`: black or white. */
  onAccent: string;
  /** Accent-colored text on the black and graphite sections. */
  accentOnDark: string;
  /** Accent-colored text on the concrete and white sections. */
  accentOnLight: string;
};

export type Rgb = [number, number, number];

export const BLACK: Rgb = [0, 0, 0];
export const WHITE: Rgb = [255, 255, 255];
/** The lightest dark surface and the darkest light surface; passing on these passes on the rest. */
export const GRAPHITE: Rgb = [28, 29, 31]; // #1c1d1f
export const CONCRETE: Rgb = [228, 229, 227]; // #e4e5e3

export function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.replace(/^#/, ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Linear mix: weight 0 → a, weight 1 → b. */
function mix(a: Rgb, b: Rgb, weight: number): Rgb {
  return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * weight) as Rgb;
}

export function relativeLuminance([r, g, b]: Rgb): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Mixes `color` toward `target` in small steps until it reaches `ratio` against `surface`. */
function shiftUntil(color: Rgb, target: Rgb, surface: Rgb, ratio: number): Rgb {
  for (let step = 0; step <= 50; step++) {
    // Round first, so the check runs on the exact color that ends up in the CSS.
    const candidate = mix(color, target, step / 50).map(Math.round) as Rgb;
    if (contrastRatio(candidate, surface) >= ratio) return candidate;
  }
  return target;
}

export function accentTokens(hex: string = DEFAULT_ACCENT): AccentTokens {
  const base = hexToRgb(hex);
  const accent = shiftUntil(base, WHITE, BLACK, 3);
  const onAccent = contrastRatio(accent, BLACK) >= contrastRatio(accent, WHITE) ? BLACK : WHITE;

  return {
    accent: rgbToHex(accent),
    accentHover: rgbToHex(mix(accent, onAccent === BLACK ? WHITE : BLACK, 0.2)),
    onAccent: rgbToHex(onAccent),
    accentOnDark: rgbToHex(shiftUntil(base, WHITE, GRAPHITE, 4.5)),
    accentOnLight: rgbToHex(shiftUntil(base, BLACK, CONCRETE, 4.5)),
  };
}

/** CSS custom properties matching the `@theme` names in globals.css. */
export function accentCssVariables(tokens: AccentTokens): Record<string, string> {
  return {
    "--color-accent": tokens.accent,
    "--color-accent-hover": tokens.accentHover,
    "--color-on-accent": tokens.onAccent,
    "--color-accent-on-dark": tokens.accentOnDark,
    "--color-accent-on-light": tokens.accentOnLight,
  };
}
