import type { CSSProperties, ReactNode } from "react";

export type EmptyStateAlign = "center" | "left";

export interface EmptyStateProps {
  /** Judul utama — dirender sebagai teks tebal (bukan heading). */
  title: ReactNode;
  description?: ReactNode;
  /** Ikon ilustrasi di atas judul. Di-wrap aria-hidden — beri label sendiri bila bermakna. */
  icon?: ReactNode;
  /** Slot aksi, mis. <Button>Tambah data</Button>. */
  action?: ReactNode;
  align?: EmptyStateAlign;
  className?: string;
  style?: CSSProperties;
}
