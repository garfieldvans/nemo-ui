import type { Meta, StoryObj } from "@storybook/react";

import { Stepper } from "./Stepper";
import type { StepperStep } from "./Stepper.types";

const meta: Meta<typeof Stepper> = {
  title: "Components/Stepper",
  component: Stepper,
};

export default meta;

type Story = StoryObj<typeof Stepper>;

const steps: StepperStep[] = [
  { label: "Profil", description: "Data diri dan kontak" },
  { label: "Alamat", description: "Alamat pengiriman" },
  { label: "Pembayaran", description: "Metode pembayaran" },
  { label: "Selesai" },
];

export const Default: Story = {
  args: {
    steps,
    defaultCurrent: 1,
  },
};

export const Vertical: Story = {
  args: {
    steps,
    defaultCurrent: 1,
    orientation: "vertical",
  },
};

export const WithError: Story = {
  args: {
    steps: [
      { label: "Profil", description: "Data diri dan kontak" },
      { label: "Alamat", description: "Alamat belum lengkap", status: "error" },
      { label: "Pembayaran", description: "Metode pembayaran" },
      { label: "Selesai" },
    ],
    current: 1,
  },
};
