import type { CSSProperties, ReactNode } from "react";

export type AccordionVariant = "bordered" | "plain";

export interface AccordionItem {
  /** Nilai unik item — identifier untuk value/onChange. */
  value: string;
  title: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /**
   * Item yang terbuka — controlled.
   * Tanpa `multiple`, array berisi maksimal satu nilai aktif.
   */
  value?: string[];
  /** Item terbuka awal — uncontrolled. */
  defaultValue?: string[];
  /** Dipanggil saat item dibuka/ditutup (controlled maupun uncontrolled). */
  onChange?: (value: string[]) => void;
  /** Izinkan lebih dari satu panel terbuka. Default false (single). */
  multiple?: boolean;
  /** Boleh menutup panel yang sedang terbuka (single mode). Default true. */
  collapsible?: boolean;
  variant?: AccordionVariant;
  className?: string;
  style?: CSSProperties;
}
