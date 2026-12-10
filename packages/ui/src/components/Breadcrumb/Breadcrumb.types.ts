import type { CSSProperties, ReactNode } from "react";

export type BreadcrumbSize = "sm" | "md";

export interface BreadcrumbItem {
  /** Label item — teks atau node kustom. */
  label: ReactNode;
  /** URL tujuan. Item terakhir selalu dirender sebagai teks (aria-current), href-nya diabaikan. */
  href?: string;
  /** Handler klik tambahan (mis. navigasi SPA). Tetap dapat diakses keyboard lewat <a>/<button>. */
  onClick?: (event: React.MouseEvent) => void;
  disabled?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Pemisah visual antar-item. Default "›" (dirender aria-hidden). */
  separator?: ReactNode;
  size?: BreadcrumbSize;
  /** Nama aksesibel navigasi (nav aria-label). Default "Breadcrumb". */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}
