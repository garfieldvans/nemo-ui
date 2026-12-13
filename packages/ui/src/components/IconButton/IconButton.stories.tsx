import { FiPlus, FiTrash2 } from "react-icons/fi";
import type { Meta, StoryObj } from "@storybook/react";

import { IconButton } from "./IconButton";

const plusIcon = <FiPlus aria-hidden="true" />;

const trashIcon = <FiTrash2 aria-hidden="true" />;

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
