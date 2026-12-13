import { darkTheme, defaultTheme, type ThemeOverride } from "./tokens";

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
  duotone: {
    palette: {
      ink: "#111111",
      yellow: "#FFD60A",
      paper: "#FFFFFF",
    },
    semantic: {
      // Hitam jadi primary: tombol utama hitam dengan teks putih, kontras aman.
      // Kuning jadi secondary/aksen, karena `*-fill` otomatis digelapkan agar
      // teks di atasnya lolos AA — kuning murni tidak bisa jadi latar teks putih.
      primary: "ink",
      secondary: "yellow",
      accent: "yellow",
      background: "yellow",
      text: "ink",
    },
    // Kanvas eksplisit: kuning terang di mode terang, hitam di mode gelap.
    surfaces: { light: "#FFD60A", dark: "#0A0A0A" },
    // Aksen dibalik per mode: emas gelap di atas kanvas kuning, kuning terang
    // di atas kanvas hitam.
    secondaryTone: { light: "#8A6A00", dark: "#FFD60A" },
    // Netral dicampur hitam, bukan kuning, supaya border tetap terbaca di atas
    // kanvas kuning.
    neutralTint: "ink",
    // 100% = tone teks memakai `secondaryTone` apa adanya, tanpa dicampur
    // CanvasText (kalau dicampur, kuning di mode gelap jadi pucat).
    tonePct: { secondary: 100 },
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
   * Warna aksen berbeda per mode (mis. emas di kanvas kuning, kuning terang di
   * kanvas hitam). Nilai ini menggantikan warna `secondary` sebagai dasar 500.
   */
  secondaryTone?: { light: string; dark: string };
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
    `color-mix(in srgb, ${base} ${pct}%, ${withColor})`;
  const soft = "var(--nemo-neutral-50)";

  const success = resolve("success");
  const text = resolve("text");
  const secondary = resolve("secondary");
  const glass = (theme as { glass?: ThemeOverride["glass"] }).glass;
  const tint = theme.neutralTint;
  const tonePct = theme.tonePct;
  const secondaryTone = theme.secondaryTone;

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
    colors: {
      primary: scale(base),
      ...(secondary
        ? {
            secondary: scale(
              secondaryTone
                ? `light-dark(${secondaryTone.light}, ${secondaryTone.dark})`
                : secondary,
            ),
          }
        : {}),
      ...(success ? { success } : {}),
      ...(tint || text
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
