import { colors } from "../foundations/colors";
import { spacing } from "../foundations/spacing";
import { radius } from "../foundations/radius";
import { shadows } from "../foundations/shadows";
import { opacity } from "../foundations/opacity";
import { fontFamily } from "../foundations/fontFamily";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ColorScale = Record<string, string>;

export interface ThemeColors {
  primary: ColorScale;
  secondary: ColorScale;
  neutral: ColorScale;
  success: string;
  warning: string;
  error: string;
  info: string;
  surface: {
    success: string;
    warning: string;
    error: string;
  };
}

export interface ThemeSpacing {
  [key: string]: string;
}

export interface ThemeRadius {
  [key: string]: string;
}

export interface ThemeShadows {
  [key: string]: string;
}

export interface ThemeOpacity {
  [key: string]: number;
}

export interface ThemeGlass {
  /**
   * Saklar efek kaca. `false` = permukaan rata (tema Monochrome): tanpa blur,
   * tanpa kilau, tanpa tepi menyala, latar solid. `true` = Liquid Glass.
   * Default `true` supaya tema lama yang belum punya blok `glass` tidak berubah.
   */
  enabled?: boolean;
  /** Radius blur untuk `backdrop-filter` permukaan kaca, mis. `"14px"`. */
  blur: string;
  /** Saturasi di belakang permukaan kaca, mis. `"1.4"`. */
  saturate: string;
  /** Warna tint permukaan kaca (dipakai translucent via color-mix). */
  tint: string;
  /** Opasitas tint di mode terang (0–100); mode gelap diturunkan otomatis. */
  surfaceOpacity: number;
  /** Warna border tepi kaca (dipakai translucent via color-mix). */
  border: string;
}

export type TonesWithStrength = "primary" | "secondary" | "success" | "warning" | "error" | "info";

export interface ThemeTokens {
  colors: ThemeColors;
  spacing: ThemeSpacing;
  radius: ThemeRadius;
  shadows: ThemeShadows;
  opacity: ThemeOpacity;
  glass: ThemeGlass;
  /**
   * Porsi warna brand saat membentuk `*-text` (0–100, default 60). Porsi kecil
   * = lebih gelap = kontras lebih tinggi. Untuk warna terang seperti kuning,
   * porsi default sering gagal AA sehingga tema perlu menurunkannya.
   */
  tonePct?: Partial<Record<TonesWithStrength, number>>;
  /**
   * Porsi warna brand saat membentuk `*-fill` (0–100, default 65). 100 = warna
   * brand apa adanya, dipakai tema yang latar tombolnya harus warna brand murni
   * (mis. duotone: hitam dengan teks putih, kuning dengan teks hitam).
   */
  fillPct?: Partial<Record<TonesWithStrength, number>>;
  /**
   * Warna teks/ikon di atas tombol primary/secondary filled. Default =
   * neutral-0. Tema beraksen terang seperti kuning perlu teks gelap di kedua
   * mode. Fill status (success/error) tidak memakai ini.
   */
  onPrimary?: string;
  fontFamily: string;
}

export type ThemeMode = "light" | "dark";

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type ThemeOverride = DeepPartial<ThemeTokens>;

// ---------------------------------------------------------------------------
// Default (light) theme — derived from existing foundations
// ---------------------------------------------------------------------------

export const defaultTheme: ThemeTokens = {
  colors: {
    primary: { ...colors.primary },
    secondary: { ...colors.secondary },
    neutral: { ...colors.neutral },
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    surface: {
      success: "#f0fdf4",
      warning: "#fffef0",
      error: "#fef7f7",
    },
  },
  spacing: { ...spacing },
  radius: { ...radius },
  shadows: { ...shadows },
  opacity: { ...opacity },
  // Default = permukaan rata. Efek kaca adalah TEMA tersendiri (lihat
  // `palette.glass` di ThemeMaps), bukan efek yang selalu menyala.
  glass: {
    enabled: false,
    blur: "0px",
    saturate: "1",
    tint: "#FFFFFF",
    surfaceOpacity: 0,
    border: "#FFFFFF",
  },
  fontFamily,
};

// ---------------------------------------------------------------------------
// Dark theme — primary scale unchanged, neutral flipped, surfaces darkened
// ---------------------------------------------------------------------------

export const darkTheme: ThemeTokens = {
  ...defaultTheme,
  colors: {
    primary: {
      50: "#1B2F52",
      100: "#23406F",
      200: "#2D5694",
      300: "#3B6DB8",
      400: "#5B9DF6",
      500: "#4285F4",
      600: "#1A73E8",
      700: "#1967D2",
      800: "#185ABC",
      900: "#174EA6",
    },
    secondary: {
      50: "#251B47",
      100: "#2E2358",
      200: "#3B2E71",
      300: "#4C3C94",
      400: "#8B78FA",
      500: "#8B5CF6",
      600: "#7C3AED",
      700: "#6D28D9",
      800: "#5B21B6",
      900: "#4C1D95",
    },
    neutral: {
      0: "#050505",
      50: "#0A0A0A",
      100: "#141414",
      200: "#1F1F1F",
      300: "#2E2E2E",
      400: "#4D4D4D",
      500: "#8B8B8B",
      600: "#A3A3A3",
      700: "#C2C2C2",
      800: "#D9D9D9",
      900: "#F0F0F0",
    },
    success: "#34A853",
    warning: "#FBBC04",
    error: "#EA4335",
    info: "#4285F4",
    surface: {
      success: "#1A2E1F",
      warning: "#2E2A14",
      error: "#2E1A1A",
    },
  },
  spacing: defaultTheme.spacing,
  radius: defaultTheme.radius,
  glass: defaultTheme.glass,
  shadows: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.35)",
    md: "0 4px 6px rgba(0, 0, 0, 0.4)",
    lg: "0 10px 15px rgba(0, 0, 0, 0.45)",
    xl: "0 20px 25px rgba(0, 0, 0, 0.5)",
  },
  opacity: defaultTheme.opacity,
};

// ---------------------------------------------------------------------------
// Flatten nested token object into CSS variable map
// ---------------------------------------------------------------------------

type CssVarMap = Record<string, string>;

function flatten(obj: Record<string, unknown>, prefix: string, out: CssVarMap): void {
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = `${prefix}-${key}`;
    if (typeof value === "string" || typeof value === "number") {
      out[fullKey] = String(value);
    } else if (typeof value === "object" && value !== null) {
      flatten(value as Record<string, unknown>, fullKey, out);
    }
  }
}

export function toCssVarMap(
  tokens: ThemeTokens,
  namespace = "nemo",
  mode: ThemeMode = "light",
): CssVarMap {
  const map: CssVarMap = {};

  // colors
  flatten(tokens.colors.primary, `--${namespace}-primary`, map);
  flatten(tokens.colors.secondary, `--${namespace}-secondary`, map);
  flatten(tokens.colors.neutral, `--${namespace}-neutral`, map);
  // Warna teks "di atas fill" (tombol filled, badge, alert). Nilainya sama
  // dengan neutral-0, tapi ditulis sebagai nilai absolut supaya tidak ikut
  // berubah saat elemen induk memakai skala plate.
  map[`--${namespace}-on-primary`] = tokens.onPrimary ?? tokens.colors.neutral["0"];
  map[`--${namespace}-success`] = tokens.colors.success;
  map[`--${namespace}-warning`] = tokens.colors.warning;
  map[`--${namespace}-error`] = tokens.colors.error;
  map[`--${namespace}-info`] = tokens.colors.info;
  flatten(tokens.colors.surface, `--${namespace}-surface`, map);

  // Tone mode-aware (CanvasText = hitam di mode terang, putih di mode gelap):
  // - `*-text` : warna teks/ikon/border di atas canvas — dicampur 60% ke
  //   CanvasText supaya kontras AA di KEDUA mode (warna brand murni sering
  //   gagal, mis. kuning 1.6:1 di atas putih).
  // - `*-fill` : bg elemen filled yang berteks neutral-0 (putih di light,
  //   gelap di dark) — dicampur 65% ke CanvasText supaya teks kontras.
  //   Pengecualian: fill brand (primary & secondary) di mode gelap dibuat
  //   putih murni, jadi teksnya perlu gelap (neutral-0 di dark = #050505).
  //   Fill status (success/warning/error/info) tetap berwarna di dua mode.
  const textTone = (hex: string, pct = 60) =>
    pct >= 100 ? hex : `color-mix(in srgb, ${hex} ${pct}%, CanvasText)`;
  const fillTone = (hex: string, name: string) => {
    const pct = tokens.fillPct?.[name as TonesWithStrength];
    if (pct !== undefined)
      return pct >= 100 ? hex : `color-mix(in srgb, ${hex} ${pct}%, CanvasText)`;
    return mode === "dark" && (name === "primary" || name === "secondary")
      ? "#FFFFFF"
      : `color-mix(in srgb, ${hex} 65%, CanvasText)`;
  };
  const tones: Array<[string, string, number?]> = [
    ["primary", tokens.colors.primary["500"]],
    ["secondary", tokens.colors.secondary["500"]],
    ["success", tokens.colors.success],
    // Kuning butuh porsi warna lebih sedikit (lebih ke arah hitam/putih)
    // supaya lolos 4.5:1 di atas canvas terang maupun gelap.
    ["warning", tokens.colors.warning, 45],
    ["error", tokens.colors.error],
    ["info", tokens.colors.info],
  ];
  for (const [name, hex, pct] of tones) {
    map[`--${namespace}-${name}-text`] = textTone(
      hex,
      tokens.tonePct?.[name as TonesWithStrength] ?? pct,
    );
    map[`--${namespace}-${name}-fill`] = fillTone(hex, name);
  }

  // spacing
  flatten(tokens.spacing, `--${namespace}-spacing`, map);

  // radius
  flatten(tokens.radius, `--${namespace}-radius`, map);

  // shadows
  flatten(tokens.shadows, `--${namespace}-shadow`, map);

  // opacity
  flatten(tokens.opacity, `--${namespace}-opacity`, map);

  // Efek kaca (glassmorphism): permukaan translucent + blur latar.
  // -*-surface: tint dengan opasitas token; mode gelap porsinya diturunkan
  //   (~45%) supaya teks terang tetap kontras di atas latar yang gelap.
  // Konsumen yang tidak mengenal token ini (tema lama dari user) tetap aman
  // lewat fallback ke glass default.
  //
  // Glass mati (`enabled: false`, mis. Monochrome): setiap komponen memakai
  // nilai fallback miliknya sendiri (solid neutral-0, neutral-50, dst). Caranya
  // dengan `initial`, yang membuat custom property menjadi guaranteed-invalid
  // sehingga `var(--nemo-glass-surface, <fallback>)` memakai fallback-nya.
  // Jadi tombol, card, modal, dan input kembali rata tanpa mengubah CSS-nya.
  const glass = tokens.glass ?? defaultTheme.glass;
  const glassOn = glass.enabled !== false;
  if (glassOn) {
    const glassSurfacePct =
      mode === "dark" ? Math.round(glass.surfaceOpacity * 0.45) : glass.surfaceOpacity;
    map[`--${namespace}-glass-blur`] = glass.blur;
    map[`--${namespace}-glass-saturate`] = glass.saturate;
    map[`--${namespace}-glass-filter`] =
      `blur(${glass.blur}) saturate(${glass.saturate}) brightness(1.06)`;
    map[`--${namespace}-glass-surface`] =
      `color-mix(in srgb, ${glass.tint} ${glassSurfacePct}%, transparent)`;
    map[`--${namespace}-glass-border`] = `color-mix(in srgb, ${glass.border} 85%, transparent)`;
    map[`--${namespace}-glass-highlight`] = `color-mix(in srgb, ${glass.border} 90%, transparent)`;
  } else {
    map[`--${namespace}-glass-blur`] = "0px";
    map[`--${namespace}-glass-saturate`] = "1";
    map[`--${namespace}-glass-filter`] = "none";
    map[`--${namespace}-glass-surface`] = "initial";
    map[`--${namespace}-glass-border`] = "initial";
    map[`--${namespace}-glass-highlight`] = "transparent";
  }

  // font family
  map[`--${namespace}-font-family`] = tokens.fontFamily;

  return map;
}
