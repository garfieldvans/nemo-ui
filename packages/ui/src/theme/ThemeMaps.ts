import type { ThemeOverride } from "./tokens";

export const palette = {
  monochrome: {
    palette: {
      ink: "#171717",
      slate: "#404040",
      steel: "#737373",
      mist: "#D4D4D4",
      paper: "#FAFAFA",
    },
    semantic: {
      primary: "ink",
      secondary: "slate",
      accent: "steel",
      background: "paper",
      text: "ink",
    },
  },
  glass: {
    palette: {
      frost: "#E0F2FE",
      sky: "#7DD3FC",
      glacier: "#0284C7",
      deep: "#0C4A6E",
      pearl: "#F0F9FF",
    },
    semantic: {
      primary: "glacier",
      secondary: "deep",
      accent: "sky",
      background: "frost",
      text: "deep",
    },
    glass: {
      blur: "20px",
      saturate: "1.6",
      // Tint = warna latar palet sendiri (frost) supaya kaca ikut nuansa
      // tema, bukan putih polos. Border pakai pearl yang terang.
      tint: "#E0F2FE",
      surfaceOpacity: 28,
      border: "#F0F9FF",
    },
  },
} as const;

// ---------------------------------------------------------------------------
// Penerapan theme → token ThemeProvider
// ---------------------------------------------------------------------------

export type ThemeName = keyof typeof palette;

export const themeNames = Object.keys(palette) as ThemeName[];

type LooseTheme = {
  palette: Record<string, string>;
  semantic: Record<string, string | undefined>;
};

function loose(name: ThemeName): LooseTheme {
  return palette[name] as LooseTheme;
}

/** Warna primary aktual (dari `semantic.primary`) — berguna untuk swatch UI. */
export function primaryColor(name: ThemeName): string {
  const theme = loose(name);
  return theme.palette[theme.semantic.primary as string];
}

/**
 * Warna canvas (dikanal dari `semantic.background`), dibedakan per mode dan
 * menyesuaikan kecerahan warna theme:
 * - background gelap (mis. deepBrown): di mode terang dipakai tipis saja
 *   (~14%) → surface tetap terang & teks hitam kontras; di mode gelap
 *   dominan (~58%) → surface tetap gelap.
 * - background terang (mis. aliceBlue): di mode terang dominan (~67%),
 *   di mode gelap ditipiskan (~4%) agar tidak menyala di atas tema gelap.
 * `undefined`/kosong = biarkan pakai surface default dari token.
 */
function hexLuminance(hex: string): number {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const lin = [0, 2, 4]
    .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function themeSurfaces(name: ThemeName): {
  light?: string;
  dark?: string;
} {
  const theme = loose(name);
  const ref = theme.semantic.background;
  const bg = ref ? theme.palette[ref] : undefined;
  if (!bg) return {};
  const l = hexLuminance(bg);
  const lightPct = Math.round(12 + 55 * l); // gelap → ~12%, terang → ~67%
  const darkPct = Math.round(58 - 54 * l); // gelap → ~58%, terang → ~4%
  return {
    light: `color-mix(in srgb, ${bg} ${lightPct}%, var(--nemo-neutral-50))`,
    dark: `color-mix(in srgb, ${bg} ${darkPct}%, var(--nemo-neutral-50))`,
  };
}

/**
 * Latar gradasi cerah untuk palet glass. Kaca `backdrop-filter` hanya
 * terlihat di atas warna — latar polos membuat blur tidak terbaca.
 * Hanya palet `glass` yang punya tahap ini; palet lain kosong.
 */
export function themeBackdrop(name: ThemeName): { light?: string; dark?: string } {
  if (name !== "glass") return {};
  const p = palette.glass.palette as Record<string, string>;
  const stops = (a: string, b: string, c: string) =>
    `linear-gradient(135deg, ${a} 0%, ${b} 48%, ${c} 100%)`;
  return {
    light: stops(p.sky, p.frost, p.pearl),
    dark: stops(p.deep, p.glacier, p.deep),
  };
}

/**
 * Ubah satu entry ThemeMaps menjadi `ThemeOverride` untuk ThemeProvider.
 *
 * Kenapa color-mix berbasis var():
 * - Skala primary 50–400 dicampur ke `var(--nemo-neutral-50)` yang ikut
 *   flip antar mode terang/gelap → satu override berlaku untuk dua mode,
 *   hover/focus ring (50–400) tidak menyala terang di tema gelap.
 * - 600–900 dicampur ke hitam (hover/active lebih gelap) di kedua mode.
 * - `semantic.text` diselaraskan ke token teks (neutral-900/800/700):
 *   900 dicampur ke `CanvasText` (hitam di mode terang, putih di mode gelap)
 *   → teks tetap terbaca di kedua mode; 800/700 diturunkan dari 900 + neutral-500
 *   agar hierarki teks utama → sekunder tetap ada.
 */
export function toThemeOverride(name: ThemeName): ThemeOverride {
  const theme = loose(name);
  // Semantic berisi NAMA warna (mis. "mintLeaf") → resolve dulu ke hex-nya.
  const resolve = (role: string): string | undefined => {
    const ref = theme.semantic[role];
    return ref ? theme.palette[ref] : undefined;
  };
  const base = resolve("primary");
  if (!base) return {};
  const mix = (pct: number, withColor: string) =>
    `color-mix(in srgb, ${base} ${pct}%, ${withColor})`;
  const soft = "var(--nemo-neutral-50)";

  const success = resolve("success");
  const text = resolve("text");
  const secondary = resolve("secondary");
  const glass = (theme as { glass?: ThemeOverride["glass"] }).glass;

  // Skala warna dari satu warna dasar (resep sama untuk primary & secondary).
  const scale = (b: string) => ({
    "50": mix(12, soft),
    "100": mix(25, soft),
    "200": mix(42, soft),
    "300": mix(62, soft),
    "400": mix(82, soft),
    "500": b,
    "600": mix(86, "#000"),
    "700": mix(74, "#000"),
    "800": mix(64, "#000"),
    "900": mix(54, "#000"),
  });

  return {
    ...(glass ? { glass } : {}),
    colors: {
      primary: scale(base),
      ...(secondary ? { secondary: scale(secondary) } : {}),
      ...(success ? { success } : {}),
      ...(text
        ? {
            neutral: {
              // Teks utama: mengikuti warna teks theme, tetap terbaca di
              // mode gelap lewat sistem warna CanvasText (40% warna theme +
              // 60% hitam/putih sesuai color-scheme → kontras ≥ 4.5:1).
              "900": `color-mix(in srgb, ${text} 40%, CanvasText)`,
              // Teks sekunder: diturunkan dari 900 (bukan cycle — properti
              // berbeda) yang dicampur neutral-500 agar tetap abu-abu.
              "800": "color-mix(in srgb, var(--nemo-neutral-900) 80%, var(--nemo-neutral-500))",
              "700": "color-mix(in srgb, var(--nemo-neutral-900) 55%, var(--nemo-neutral-500))",
            },
          }
        : {}),
    },
  };
}
