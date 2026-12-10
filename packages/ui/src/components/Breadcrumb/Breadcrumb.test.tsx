import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import { Breadcrumb } from "./Breadcrumb";
import type { BreadcrumbItem } from "./Breadcrumb.types";

const items: BreadcrumbItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Project", href: "/project" },
  { label: "Pengaturan", href: "/project/settings" },
];

describe("Breadcrumb", () => {
  it("renders a nav landmark with an ordered list of links", () => {
    render(<Breadcrumb items={items} ariaLabel="Navigasi situs" />);
    expect(screen.getByRole("navigation", { name: "Navigasi situs" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Beranda" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Project" })).toHaveAttribute("href", "/project");
  });

  it("marks the last item as the current page and not a link", () => {
    render(<Breadcrumb items={items} />);
    const current = screen.getByText("Pengaturan");
    expect(current.closest("[aria-current]")).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: "Pengaturan" })).toBeNull();
  });

  it("defaults the accessible name to Breadcrumb", () => {
    render(<Breadcrumb items={items} />);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeDefined();
  });

  it("renders items without href as buttons and fires onClick", () => {
    const onClick = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Beranda", onClick },
          { label: "Detail" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Beranda" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders a custom separator hidden from assistive technology", () => {
    const { container } = render(<Breadcrumb items={items} separator="\\" />);
    const separators = container.querySelectorAll('[aria-hidden="true"]');
    expect(separators).toHaveLength(items.length - 1);
    expect(separators[0]).toHaveTextContent("\\");
  });

  it("disables a button item and does not fire its onClick", () => {
    const onClick = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Beranda", onClick, disabled: true },
          { label: "Detail" },
        ]}
      />,
    );
    const button = screen.getByRole("button", { name: "Beranda" });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
