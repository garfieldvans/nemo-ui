import { FiInbox } from "react-icons/fi";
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
    icon: <FiInbox size={48} aria-hidden="true" />,
  },
};
