import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders children text inside a presentational wrapper by default", () => {
    render(<Chip>Desain</Chip>);
    const chip =
      screen.getByText("Desain").closest("span")?.parentElement ?? screen.getByText("Desain");
    expect(chip).toBeDefined();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("applies default color, variant, and size classes", () => {
    render(<Chip>Default</Chip>);
    const chip = screen.getByText("Default").parentElement;
    expect(chip?.className).toContain("chip--filled");
    expect(chip?.className).toContain("chip--primary");
    expect(chip?.className).toContain("chip--md");
  });

  it("applies custom color, variant, and size classes", () => {
    render(
      <Chip color="success" variant="outlined" size="sm">
        OK
      </Chip>,
    );
    const chip = screen.getByText("OK").parentElement;
    expect(chip?.className).toContain("chip--outlined");
    expect(chip?.className).toContain("chip--success");
    expect(chip?.className).toContain("chip--sm");
  });

  it("merges a custom className", () => {
    render(<Chip className="custom-class">Tag</Chip>);
    expect(screen.getByText("Tag").parentElement?.className).toContain("custom-class");
  });

  it("renders the label as a button only when onClick is provided and calls it once", () => {
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>Filter</Chip>);
    const button = screen.getByRole("button", { name: "Filter" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("shows the remove button with an accessible name from removeLabel and calls onRemove", () => {
    const onRemove = vi.fn();
    render(
      <Chip onRemove={onRemove} removeLabel="Hapus filter Desain">
        Desain
      </Chip>,
    );
    const remove = screen.getByRole("button", { name: "Hapus filter Desain" });
    expect(remove.getAttribute("type")).toBe("button");
    fireEvent.click(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("defaults the remove accessible name from string children", () => {
    render(<Chip onRemove={() => {}}>Desain</Chip>);
    expect(screen.getByRole("button", { name: "Hapus Desain" })).toBeDefined();
  });

  it("does not trigger the chip onClick when the remove button is clicked", () => {
    const onClick = vi.fn();
    const onRemove = vi.fn();
    render(
      <Chip onClick={onClick} onRemove={onRemove}>
        Desain
      </Chip>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Hapus Desain" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("disables both the label button and the remove button when disabled", () => {
    render(
      <Chip disabled onClick={() => {}} onRemove={() => {}}>
        Desain
      </Chip>,
    );
    expect(screen.getByRole("button", { name: "Desain" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Hapus Desain" })).toBeDisabled();
    expect(screen.getByText("Desain").parentElement?.className).toContain("chip--disabled");
  });
});
