import { darkTheme, defaultTheme, type ThemeOverride } from "./tokens";

// Skala netral duotone kuning-hitam: [token, mode terang, mode gelap].
// Terang: kanvas #FAFAF7, surface putih, border #E5E5DD, teks #171717.
// Gelap: kanvas #111111, surface #1A1A1A, border #353535, teks #F5F5F5.
const DUOTONE_NEUTRALS: Record<string, string> = {
  "0": "light-dark(#FFFFFF, #1A1A1A)",
  "50": "light-dark(#FAFAF7, #111111)",
  "100": "light-dark(#F4F4EF, #252525)",
  "200": "light-dark(#E5E5DD, #353535)",
  "300": "light-dark(#D8D8CE, #444444)",
  "400": "light-dark(#B4B4A8, #5C5C5C)",
  "500": "light-dark(#6E6E66, #8F8F8F)",
  "600": "light-dark(#737373, #8F8F8F)",
  "700": "light-dark(#4F4F4A, #A3A3A3)",
  "800": "light-dark(#2E2E2A, #DDDDDD)",
  "900": "light-dark(#171717, #F5F5F5)",
};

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
  // Liquid Glass (Apple): kaca bening abu netral. Tint nyaris tak
  // terlihat, isi di belakang tembus dengan saturasi naik, tepi menyala.
  // Warna brand tetap netral seperti Monochrome; bedanya ada di kaca.
  // Ini satu-satunya tema yang menyalakan efek kaca (`enabled: true`).
  // Monochrome sengaja tidak punya blok `glass`, jadi ia memakai default
  // rata dari tokens.ts: putih/hitam/abu tanpa blur dan tanpa kilau.
  glass: {
    palette: {
      mist: "#F2F2F7",
      silver: "#C7C7CC",
      graphite: "#48484A",
      ink: "#1C1C1E",
      pearl: "#FFFFFF",
    },
    semantic: {
      primary: "ink",
      secondary: "graphite",
      accent: "silver",
      background: "mist",
      text: "ink",
    },
    glass: {
      enabled: true,
      blur: "16px",
      saturate: "1.8",
      // Tint sangat tipis: Liquid Glass hampir tanpa warna sendiri.
      tint: "#FFFFFF",
      surfaceOpacity: 18,
      border: "#FFFFFF",
    },
  },
  // Duotone: hanya dua warna — kuning terang dan hitam. Mode terang memakai
  // kanvas kuning dengan teks hitam; mode gelap dibalik: kanvas hitam dengan
  // aksen kuning. Permukaan rata, jadi tanpa blok `glass`.
  // Duotone: kuning terang + hitam, dengan plate yang dibalik.
  // - Mode terang: kanvas kuning, kartu/tombol/input hitam, teks di dalamnya putih.
  // - Mode gelap: kanvas hitam, kartu/tombol/input kuning, teks di dalamnya hitam.
  // Teks yang duduk langsung di kanvas tetap hitam (terang) / terang (gelap).
  // Duotone kuning-hitam: kuning jadi satu-satunya aksen, sisanya netral
  // hangat (terang) dan netral gelap.
  duotone: {
    palette: {
      yellow: "#E5C400",
      paper: "#FAFAF7",
      ink: "#171717",
    },
    semantic: {
      primary: "yellow",
      secondary: "yellow",
      accent: "yellow",
      background: "paper",
      text: "ink",
    },
    // Kanvas eksplisit: #FAFAF7 di mode terang, #111111 di mode gelap.
    surfaces: { light: "#FAFAF7", dark: "#111111" },
    // Kuning dibedakan per mode: #E5C400 (terang) dan #F5D90A (gelap) supaya
    // sama-sama terbaca di latar masing-masing.
    tonePair: { light: "#E5C400", dark: "#F5D90A" },
    // Hover kuning: sedikit lebih gelap di terang, lebih terang di gelap.
    hover: { light: "#D4B500", dark: "#FFE84A" },
    neutrals: DUOTONE_NEUTRALS,
    // 45% menyisakan cukup hitam/putih untuk teks aksen (≈7:1 terang, ≈15:1 gelap).
    tonePct: { primary: 45, secondary: 45 },
    // 100% = bg tombol kuning murni (bukan dicampur hitam).
    fillPct: { primary: 100, secondary: 100 },
    // Teks di atas tombol kuning selalu gelap, di kedua mode.
    onPrimary: "light-dark(#171717, #111111)",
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
  /** Warna untuk mencampur skala netral (khusus tema duotone). */
  neutralTint?: string;
  /**
   * Kanvas eksplisit per mode. Kalau ada, `themeSurfaces()` memakai nilai ini
   * langsung, bukan menurunkan warna dari `semantic.background`.
   */
  surfaces?: { light: string; dark: string };
  /** Porsi warna saat membentuk `*-text`; lihat `ThemeTokens.tonePct`. */
  tonePct?: ThemeOverride["tonePct"];
  /**
   * Warna brand yang dibalik per mode (mis. hitam di kanvas kuning, kuning di
   * kanvas hitam). Nilai ini menggantikan `semantic.primary` sebagai dasar 500.
   */
  tonePair?: { light: string; dark: string };
  /** Porsi warna saat membentuk `*-fill`; lihat `ThemeTokens.fillPct`. */
  fillPct?: ThemeOverride["fillPct"];
  /** Skala netral eksplisit per mode (nilai `light-dark(...)`). */
  neutrals?: Record<string, string>;
  /** Warna hover brand per mode; menggantikan turunan 600. */
  hover?: { light: string; dark: string };
  /** Warna teks di atas tombol primary/secondary filled. */
  onPrimary?: string;
};

// Skala netral tema duotone: [token, porsi mode terang, porsi mode gelap].
// Porsi kecil (7–20%) supaya warna tema terasa, tapi kontras teks tetap aman.
// `light-dark()` memberi satu nilai untuk dua mode — ThemeProvider selalu
// men-set `color-scheme` pada wrapper-nya.
const TINT_STEPS = [
  ["50", 6, 6],
  ["100", 8, 8],
  ["200", 11, 10],
  ["300", 13, 11],
  ["400", 15, 13],
  ["500", 16, 15],
  ["600", 14, 14],
] as const;

function tintedNeutrals(tint: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, lightPct, darkPct] of TINT_STEPS) {
    const light = defaultTheme.colors.neutral[key];
    const dark = darkTheme.colors.neutral[key];
    out[key] =
      `light-dark(color-mix(in srgb, ${tint} ${lightPct}%, ${light}), color-mix(in srgb, ${tint} ${darkPct}%, ${dark}))`;
  }
  return out;
}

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
  // Tema dengan kanvas eksplisit (mis. duotone) memakai nilainya sendiri.
  if (theme.surfaces) return { ...theme.surfaces };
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
    `color-mix(in srgb, ${brand} ${pct}%, ${withColor})`;
  const soft = "var(--nemo-neutral-50)";

  const success = resolve("success");
  const text = resolve("text");
  const secondary = resolve("secondary");
  const glass = (theme as { glass?: ThemeOverride["glass"] }).glass;
  const tint = theme.neutralTint;
  const tonePct = theme.tonePct;
  const fillPct = theme.fillPct;
  const pair = theme.tonePair;
  // Warna brand efektif: ikut berubah per mode kalau tema punya `tonePair`.
  const brand = pair ? `light-dark(${pair.light}, ${pair.dark})` : base;
  const hoverPair = theme.hover;
  // Hover memakai pasangan warna tema kalau ada (600 = state hover).
  const withHover = (s: Record<string, string>) =>
    hoverPair ? { ...s, "600": `light-dark(${hoverPair.light}, ${hoverPair.dark})` } : s;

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
    ...(tonePct ? { tonePct } : {}),
    ...(fillPct ? { fillPct } : {}),
    ...(theme.onPrimary ? { onPrimary: theme.onPrimary } : {}),
    colors: {
      primary: withHover(scale(brand)),
      ...(secondary ? { secondary: withHover(scale(secondary === base ? brand : secondary)) } : {}),
      ...(success ? { success } : {}),
      ...(theme.neutrals
        ? { neutral: theme.neutrals }
        : tint || text
          ? {
              neutral: {
                // Tema duotone: netral dasar dicampur warna tema.
                ...(tint ? tintedNeutrals(tint) : {}),
                ...(text
                  ? {
                      // Teks utama: mengikuti warna teks theme, tetap terbaca di
                      // mode gelap lewat sistem warna CanvasText (40% warna theme +
                      // 60% hitam/putih sesuai color-scheme → kontras ≥ 4.5:1).
                      "900": `color-mix(in srgb, ${text} 40%, CanvasText)`,
                      // Teks sekunder: diturunkan dari 900 (bukan cycle — properti
                      // berbeda) yang dicampur neutral-500 agar tetap abu-abu.
                      "800":
                        "color-mix(in srgb, var(--nemo-neutral-900) 80%, var(--nemo-neutral-500))",
                      "700":
                        "color-mix(in srgb, var(--nemo-neutral-900) 55%, var(--nemo-neutral-500))",
                    }
                  : {}),
              },
            }
          : {}),
    },
  };
}
