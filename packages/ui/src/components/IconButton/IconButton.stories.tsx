import type { Meta, StoryObj } from "@storybook/react";

import { IconButton } from "./IconButton";

const plusIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const trashIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  args: {
    label: "Tambah",
    children: plusIcon,
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <IconButton label="Tambah (filled)" variant="filled">
        {plusIcon}
      </IconButton>
      <IconButton label="Hapus (outlined)" variant="outlined" color="secondary">
        {trashIcon}
      </IconButton>
      <IconButton label="Tambah (text)" variant="text">
        {plusIcon}
      </IconButton>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <IconButton label="Tambah kecil" size="sm">
        {plusIcon}
      </IconButton>
      <IconButton label="Tambah sedang" size="md">
        {plusIcon}
      </IconButton>
      <IconButton label="Tambah besar" size="lg">
        {plusIcon}
      </IconButton>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: "Tambah (nonaktif)",
    disabled: true,
    children: plusIcon,
  },
};
