import type { Meta, StoryObj } from "@storybook/react";

import { Accordion } from "./Accordion";
import type { AccordionItem } from "./Accordion.types";

const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
};

export default meta;

type Story = StoryObj<typeof Accordion>;

const items: AccordionItem[] = [
  {
    value: "akun",
    title: "Akun",
    content: <p>Kelola nama, email, dan preferensi akun pengguna.</p>,
  },
  {
    value: "tagihan",
    title: "Tagihan",
    content: <p>Lihat riwayat pembayaran dan invoice bulanan.</p>,
  },
  {
    value: "keamanan",
    title: "Keamanan",
    content: <p>Ubah kata sandi dan aktifkan autentikasi dua faktor.</p>,
  },
];

export const Default: Story = {
  args: {
    items,
    defaultValue: ["akun"],
  },
};

export const Multiple: Story = {
  args: {
    items,
    multiple: true,
    defaultValue: ["akun", "tagihan"],
  },
};

export const Plain: Story = {
  args: {
    items,
    variant: "plain",
    defaultValue: ["akun"],
  },
};
