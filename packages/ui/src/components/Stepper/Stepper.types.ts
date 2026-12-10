import type { CSSProperties, ReactNode } from "react";

export type StepperOrientation = "horizontal" | "vertical";
export type StepperStepStatus = "complete" | "current" | "upcoming" | "error";

export interface StepperStep {
  label: ReactNode;
  description?: ReactNode;
  /** Override status. Tanpa ini: index < current = complete, == current = current, sisanya upcoming. */
  status?: StepperStepStatus;
}

export interface StepperProps {
  steps: StepperStep[];
  /** Index step aktif (0-based) — controlled. */
  current?: number;
  /** Index step aktif awal — uncontrolled. Default 0. */
  defaultCurrent?: number;
  /** Dipanggil saat step selesai diklik untuk kembali ke sana. */
  onChange?: (current: number) => void;
  orientation?: StepperOrientation;
  className?: string;
  style?: CSSProperties;
}
