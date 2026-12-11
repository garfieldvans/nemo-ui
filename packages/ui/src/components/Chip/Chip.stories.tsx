import type { Meta, StoryObj } from "@storybook/react";

import { Chip } from "./Chip";
import { Stack } from "../Stack/Stack";

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["filled", "outlined"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "error", "neutral"],
    },
    size: {
      control: "radio",
      options: ["sm", "md"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Chip>;

const colors = ["primary", "secondary", "success", "warning", "error", "neutral"] as const;

export const Default: Story = {
  args: {
    children: "Chip",
  },
};

export const Variants: Story = {
  render: () => (
    <Stack direction="column" spacing={4}>
      <Stack direction="row" spacing={2} wrap>
        {colors.map((c) => (
          <Chip key={c} color={c} variant="filled">
            {c}
          </Chip>
        ))}
      </Stack>
      <Stack direction="row" spacing={2} wrap>
        {colors.map((c) => (
          <Chip key={c} color={c} variant="outlined">
            {c}
          </Chip>
        ))}
      </Stack>
    </Stack>
  ),
};

export const Removable: Story = {
  render: () => (
    <Stack direction="row" spacing={2} wrap>
      <Chip onRemove={() => {}} removeLabel="Hapus filter Desain">
        Desain
      </Chip>
      <Chip color="success" variant="outlined" onRemove={() => {}}>
        Terverifikasi
      </Chip>
      <Chip color="neutral" size="sm" onRemove={() => {}}>
        react
      </Chip>
    </Stack>
  ),
};

export const Clickable: Story = {
  render: () => (
    <Stack direction="row" spacing={2} wrap>
      <Chip onClick={() => {}}>Semua</Chip>
      <Chip variant="outlined" onClick={() => {}}>
        Terpilih
      </Chip>
    </Stack>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Stack direction="row" spacing={2} wrap>
      <Chip disabled>Nonaktif</Chip>
      <Chip disabled onRemove={() => {}}>
        Desain
      </Chip>
    </Stack>
  ),
};
