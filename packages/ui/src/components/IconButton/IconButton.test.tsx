import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

import { IconButton } from "./IconButton";

const icon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M12 5v14M5 12h14" strokeWidth={2} strokeLinecap="round" />
  </svg>
);

describe("IconButton", () => {
  it("renders children icon with accessible name from label", () => {
    render(<IconButton label="Tambah">{icon}</IconButton>);
    expect(screen.getByRole("button", { name: "Tambah" })).toBeDefined();
  });

  it("defaults title to label for native tooltip", () => {
    render(<IconButton label="Tambah">{icon}</IconButton>);
    const btn = screen.getByRole("button", { name: "Tambah" });
    expect(btn.getAttribute("title")).toBe("Tambah");
    expect(btn.getAttribute("aria-label")).toBe("Tambah");
  });

  it("applies default Button variant, color, and size classes", () => {
    render(<IconButton label="Tambah">{icon}</IconButton>);
    const btn = screen.getByRole("button", { name: "Tambah" });
    expect(btn.className).toContain("button--filled");
    expect(btn.className).toContain("button--primary");
    expect(btn.className).toContain("button--md");
  });

  it("forwards variant, color, and size props to Button", () => {
    render(
      <IconButton label="Hapus" variant="outlined" color="secondary" size="lg">
        {icon}
      </IconButton>,
    );
    const btn = screen.getByRole("button", { name: "Hapus" });
    expect(btn.className).toContain("button--outlined");
    expect(btn.className).toContain("button--secondary");
    expect(btn.className).toContain("button--lg");
  });

  it("calls onClick once when clicked", () => {
    const onClick = vi.fn();
    render(
      <IconButton label="Tambah" onClick={onClick}>
        {icon}
      </IconButton>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("passes disabled through to the button", () => {
    render(
      <IconButton label="Tambah" disabled>
        {icon}
      </IconButton>,
    );
    const btn = screen.getByRole("button", { name: "Tambah" }) as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
  });

  it("defaults type to button and allows submit override", () => {
    const { rerender } = render(<IconButton label="Tambah">{icon}</IconButton>);
    expect(screen.getByRole("button", { name: "Tambah" }).getAttribute("type")).toBe("button");

    rerender(
      <IconButton label="Kirim" type="submit">
        {icon}
      </IconButton>,
    );
    expect(screen.getByRole("button", { name: "Kirim" }).getAttribute("type")).toBe("submit");
  });

  it("lets explicit aria-label and title override label", () => {
    render(
      <IconButton label="Tambah" aria-label="Buat baru" title="Shortcut: N">
        {icon}
      </IconButton>,
    );
    const btn = screen.getByRole("button", { name: "Buat baru" });
    expect(btn.getAttribute("title")).toBe("Shortcut: N");
  });
});
