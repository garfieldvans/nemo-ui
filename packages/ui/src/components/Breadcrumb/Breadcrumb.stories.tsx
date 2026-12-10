import type { Meta, StoryObj } from "@storybook/react";

import { Breadcrumb } from "./Breadcrumb";
import type { BreadcrumbItem } from "./Breadcrumb.types";

const meta: Meta<typeof Breadcrumb> = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
};

export default meta;

type Story = StoryObj<typeof Breadcrumb>;

const items: BreadcrumbItem[] = [
  { label: "Beranda", href: "#" },
  { label: "Project", href: "#" },
  { label: "Pengaturan", href: "#" },
];

export const Default: Story = {
  args: {
    items,
  },
};

export const Small: Story = {
  args: {
    items,
    size: "sm",
  },
};

export const WithButtons: Story = {
  args: {
    items: [
      { label: "Beranda" },
      { label: "Project" },
      { label: "Pengaturan" },
    ],
    separator: "/",
  },
};
