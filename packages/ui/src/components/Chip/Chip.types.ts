import type { CSSProperties, ReactNode } from "react";
import type { BadgeColor, BadgeSize } from "../Badge/Badge.types";

export type ChipColor = BadgeColor;
export type ChipSize = BadgeSize;
export type ChipVariant = "filled" | "outlined";

export interface ChipProps {
  /** Teks label chip. */
  children: ReactNode;
  /** Warna chip — reuse skala warna Badge. */
  color?: ChipColor;
  /** `filled` = latar penuh warna; `outlined` = transparan dengan border berwarna. */
  variant?: ChipVariant;
  size?: ChipSize;
  /** Bila diisi, label chip bisa diklik (dirender <button type="button"> di dalam wrapper); tanpa onClick chip bersifat presentational seperti Badge. */
  onClick?: () => void;
  /**
   * Nama aksesibel tombol hapus, mis. "Hapus filter Desain".
   * Bila tidak diisi, otomatis "Hapus <label>" dari children string.
   * Beri nilai eksplisit bila label chip ambigu bagi screen reader.
   */
  removeLabel?: string;
  /** Bila diisi, tombol hapus (×) muncul dan memanggil handler ini. */
  onRemove?: () => void;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}
