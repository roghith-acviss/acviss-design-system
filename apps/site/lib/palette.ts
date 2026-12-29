/** Small colour maths for the colour playground. No dependencies. */

export type Rgb = [number, number, number];

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
export const ALPHAS = [10, 20, 30, 40, 50, 60, 70, 80, 90] as const;

export function isHex(v: string) {
  return /^#[0-9a-f]{6}$/i.test(v);
}

export function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: Rgb) {
  const h = (x: number) =>
    Math.max(0, Math.min(255, Math.round(x)))
      .toString(16)
      .padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export function rgbToHsl([r, g, b]: Rgb): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

export function hslToRgb(h: number, s: number, l: number): Rgb {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function lum([r, g, b]: Rgb) {
  const f = (v: number) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: string, b: string) {
  const [x, y] = [lum(hexToRgb(a)), lum(hexToRgb(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** White or near-black, whichever reads better on the colour. White wins when it passes AA. */
export function onColour(hex: string) {
  return contrast(hex, '#ffffff') >= 4.5 ? '#ffffff' : '#121212';
}

/** A 50 to 900 ramp with the seed at 500. Tints mix towards white, shades towards black. */
export function ramp(seed: string): Record<number, string> {
  const c = hexToRgb(seed);
  const white: Rgb = [255, 255, 255];
  const black: Rgb = [18, 18, 18];
  const t: Record<number, [Rgb, number]> = {
    50: [white, 0.9],
    100: [white, 0.72],
    200: [white, 0.6],
    300: [white, 0.4],
    400: [white, 0.2],
    500: [white, 0],
    600: [black, 0.08],
    700: [black, 0.3],
    800: [black, 0.46],
    900: [black, 0.6],
  };
  const out: Record<number, string> = {};
  for (const s of STEPS) out[s] = rgbToHex(mix(c, t[s][0], t[s][1]));
  return out;
}

const NEUTRAL_L: Record<number, number> = {
  50: 1,
  100: 0.98,
  150: 0.98,
  200: 0.96,
  300: 0.933,
  400: 0.878,
  500: 0.741,
  600: 0.62,
  700: 0.42,
  800: 0.26,
  900: 0.07,
};

/** Neutral ramp: the default greys' lightness steps, tinted with the seed's hue. */
export function neutralRamp(seed: string): Record<number, string> {
  const [h, s] = rgbToHsl(hexToRgb(seed));
  const sat = Math.min(s, 0.3);
  const out: Record<number, string> = {};
  for (const k of Object.keys(NEUTRAL_L)) {
    const step = Number(k);
    out[step] = rgbToHex(hslToRgb(h, step === 50 ? 0 : sat, NEUTRAL_L[step]));
  }
  return out;
}

export type Family = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

/** CSS custom properties that re-colour one family. */
export function familyVars(name: Family, seed: string): Record<string, string> {
  const v: Record<string, string> = {};
  if (name === 'neutral') {
    const r = neutralRamp(seed);
    for (const k of Object.keys(r)) v[`--ac-color-neutral-${k}`] = r[Number(k)];
    return v;
  }
  const r = ramp(seed);
  for (const s of STEPS) v[`--ac-color-${name}-${s}`] = r[s];
  const [R, G, B] = hexToRgb(seed);
  for (const a of ALPHAS) v[`--ac-color-${name}-a${a}`] = `rgb(${R} ${G} ${B} / ${a / 100})`;
  v[`--ac-color-on-${name}`] = onColour(seed);
  return v;
}

/** Preview-only extras: secondary tints the container roles, tertiary tints hover, selection and focus. */
export function secondaryVars(seed: string): Record<string, string> {
  const r = ramp(seed);
  return {
    '--ac-color-primary-container': r[50],
    '--ac-color-on-primary-container': r[700],
  };
}

export function tertiaryVars(seed: string): Record<string, string> {
  const [R, G, B] = hexToRgb(seed);
  const a = (n: number) => `rgb(${R} ${G} ${B} / ${n})`;
  return {
    '--ac-color-primary-a10': a(0.1),
    '--ac-color-primary-a20': a(0.2),
    '--ac-color-primary-a30': a(0.3),
    '--ac-color-primary-a40': a(0.4),
    '--ac-color-focus-ring': a(0.25),
  };
}

export function randomSeed() {
  const h = Math.floor(Math.random() * 360);
  return rgbToHex(hslToRgb(h, 0.7, 0.48));
}

export function shiftHue(seed: string, deg: number) {
  const [h, s, l] = rgbToHsl(hexToRgb(seed));
  return rgbToHex(hslToRgb((h + deg) % 360, s, l));
}

export function tintedGrey(seed: string) {
  const [h] = rgbToHsl(hexToRgb(seed));
  return rgbToHex(hslToRgb(h, 0.1, 0.42));
}

/**
 * The semantic roles point at the ramps with var(). A custom property that uses var() is worked out
 * where it is declared, so a preview wrapper has to declare the roles again to pick up its own ramps.
 */
const ROLES: [string, string][] = [
  ['--ac-color-primary', 'var(--ac-color-primary-500)'],
  ['--ac-color-on-primary', 'var(--ac-color-neutral-50)'],
  ['--ac-color-primary-container', 'var(--ac-color-primary-50)'],
  ['--ac-color-on-primary-container', 'var(--ac-color-primary-700)'],
  ['--ac-color-success', 'var(--ac-color-success-500)'],
  ['--ac-color-on-success', 'var(--ac-color-neutral-50)'],
  ['--ac-color-success-container', 'var(--ac-color-success-50)'],
  ['--ac-color-on-success-container', 'var(--ac-color-success-700)'],
  ['--ac-color-warning', 'var(--ac-color-warning-500)'],
  ['--ac-color-on-warning', 'var(--ac-color-neutral-900)'],
  ['--ac-color-warning-container', 'var(--ac-color-warning-50)'],
  ['--ac-color-on-warning-container', 'var(--ac-color-warning-800)'],
  ['--ac-color-error', 'var(--ac-color-error-500)'],
  ['--ac-color-on-error', 'var(--ac-color-neutral-50)'],
  ['--ac-color-error-container', 'var(--ac-color-error-50)'],
  ['--ac-color-on-error-container', 'var(--ac-color-error-700)'],
  ['--ac-color-info', 'var(--ac-color-info-500)'],
  ['--ac-color-on-info', 'var(--ac-color-neutral-50)'],
  ['--ac-color-info-container', 'var(--ac-color-info-50)'],
  ['--ac-color-on-info-container', 'var(--ac-color-info-700)'],
  ['--ac-color-background', 'var(--ac-color-neutral-150)'],
  ['--ac-color-surface', 'var(--ac-color-neutral-200)'],
  ['--ac-color-surface-bright', 'var(--ac-color-neutral-100)'],
  ['--ac-color-surface-container-lowest', 'var(--ac-color-neutral-50)'],
  ['--ac-color-surface-container-low', 'var(--ac-color-neutral-100)'],
  ['--ac-color-surface-container', 'var(--ac-color-neutral-200)'],
  ['--ac-color-surface-container-high', 'var(--ac-color-neutral-300)'],
  ['--ac-color-surface-container-highest', 'var(--ac-color-neutral-400)'],
  ['--ac-color-on-surface', 'var(--ac-color-neutral-900)'],
  ['--ac-color-on-surface-variant', 'var(--ac-color-neutral-700)'],
  ['--ac-color-white', 'var(--ac-color-neutral-50)'],
  ['--ac-color-outline-1', 'var(--ac-color-black-a10)'],
  ['--ac-color-outline-2', 'var(--ac-color-black-a12)'],
  ['--ac-color-outline-3', 'var(--ac-color-black-a16)'],
  ['--ac-color-outline-4', 'var(--ac-color-black-a20)'],
  ['--ac-color-outline-5', 'var(--ac-color-black-a24)'],
  ['--ac-color-outline-strong', '#8c8c8c'],
  ['--ac-color-scrim', 'var(--ac-color-black-a70)'],
  ['--ac-color-control-track', 'var(--ac-color-neutral-400)'],
  ['--ac-color-control-border', 'var(--ac-color-neutral-500)'],
  ['--ac-color-control-border-strong', 'var(--ac-color-neutral-600)'],
  ['--ac-color-focus-ring', 'var(--ac-color-primary-a20)'],
];
export function roleVars(): Record<string, string> {
  return Object.fromEntries(ROLES);
}
