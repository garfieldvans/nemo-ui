import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

import type { ButtonColor, ButtonSize, ButtonVariant } from "../Button/Button.types";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;

  /**
   * Nama aksesibel untuk ikon. Dipakai sebagai `aria-label` dan — bila
   * `title` tidak diisi pemanggil — juga sebagai `title` (tooltip native).
   * Wajib diisi karena tombol hanya berisi ikon tidak punya teks yang
   * bisa dibaca screen reader.
   */
  label: string;

  children: ReactNode;

  className?: string;
  style?: CSSProperties;
}
