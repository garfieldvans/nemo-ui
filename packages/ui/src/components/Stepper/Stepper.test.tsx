import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import { Stepper } from "./Stepper";
import type { StepperStep } from "./Stepper.types";

const steps: StepperStep[] = [
  { label: "Profil", description: "Data diri" },
  { label: "Alamat" },
  { label: "Pembayaran" },
  { label: "Selesai" },
];

const statuses = () =>
  screen.getAllByRole("listitem").map((li) => li.getAttribute("data-status"));

describe("Stepper", () => {
  it("derives complete/current/upcoming from current (default 0)", () => {
    render(<Stepper steps={steps} />);
    expect(statuses()).toEqual(["current", "upcoming", "upcoming", "upcoming"]);
    expect(screen.getByText("Profil").closest("li")).toHaveAttribute("aria-current", "step");
  });

  it("marks earlier steps complete and the current step with aria-current=step", () => {
    render(<Stepper steps={steps} current={2} />);
    expect(statuses()).toEqual(["complete", "complete", "current", "upcoming"]);
    expect(screen.getByText("Pembayaran").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Profil").closest("li")).not.toHaveAttribute("aria-current");
  });

  it("renders step numbers and descriptions", () => {
    render(<Stepper steps={steps} current={1} />);
    expect(screen.getByText("Data diri")).toBeDefined();
    expect(screen.getByText("3")).toBeDefined();
  });

  it("only renders complete steps as buttons and fires onChange when clicked", () => {
    const onChange = vi.fn();
    render(<Stepper steps={steps} current={2} onChange={onChange} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: /Profil/ }));
    expect(onChange).toHaveBeenCalledWith(0);

    fireEvent.click(screen.getByRole("button", { name: /Alamat/ }));
    expect(onChange).toHaveBeenLastCalledWith(1);
  });

  it("updates current when a complete step is clicked (uncontrolled)", () => {
    render(<Stepper steps={steps} defaultCurrent={2} />);
    fireEvent.click(screen.getByRole("button", { name: /Profil/ }));
    expect(statuses()).toEqual(["current", "upcoming", "upcoming", "upcoming"]);
  });

  it("does not move on click when controlled until the parent updates current", () => {
    const onChange = vi.fn();
    const { rerender } = render(<Stepper steps={steps} current={2} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Alamat/ }));
    expect(onChange).toHaveBeenCalledWith(1);
    expect(statuses()).toEqual(["complete", "complete", "current", "upcoming"]);

    rerender(<Stepper steps={steps} current={1} onChange={onChange} />);
    expect(statuses()).toEqual(["complete", "current", "upcoming", "upcoming"]);
  });

  it("honors an explicit status override (error)", () => {
    render(
      <Stepper
        steps={[
          { label: "Profil" },
          { label: "Alamat", status: "error" },
          { label: "Pembayaran" },
        ]}
        current={1}
      />,
    );
    expect(statuses()).toEqual(["complete", "error", "upcoming"]);
    // Step error bukan tombol — tidak bisa diklik kembali.
    expect(screen.queryByRole("button", { name: /Alamat/ })).toBeNull();
  });

  it("renders vertical orientation", () => {
    const { container } = render(<Stepper steps={steps} current={1} orientation="vertical" />);
    expect(container.querySelector("ol")).toBeDefined();
    expect(statuses()).toEqual(["complete", "current", "upcoming", "upcoming"]);
  });
});
