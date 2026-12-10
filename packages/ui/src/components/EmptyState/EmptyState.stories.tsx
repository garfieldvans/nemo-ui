import type { Meta, StoryObj } from "@storybook/react";

import { EmptyState } from "./EmptyState";
import { Button } from "../Button/Button";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    title: "Belum ada data",
    description: "Data yang Anda cari akan muncul di sini setelah ditambahkan.",
    action: <Button>Tambah data</Button>,
  },
};

export const LeftAligned: Story = {
  args: {
    title: "Tidak ada hasil",
    description: "Coba ubah kata kunci atau filter pencarian Anda.",
    align: "left",
  },
};

export const WithIcon: Story = {
  args: {
    title: "Kotak masuk kosong",
    description: "Anda sudah membaca semua pesan.",
    icon: (
      <svg
        width={48}
        height={48}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      </svg>
    ),
  },
};
