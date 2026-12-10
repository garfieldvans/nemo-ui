import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(<EmptyState title="Belum ada data" description="Tambahkan data pertama Anda." />);
    expect(screen.getByText("Belum ada data")).toBeDefined();
    expect(screen.getByText("Tambahkan data pertama Anda.")).toBeDefined();
  });

  it("renders the action slot", () => {
    render(
      <EmptyState title="Belum ada data" action={<button type="button">Tambah data</button>} />,
    );
    expect(screen.getByRole("button", { name: "Tambah data" })).toBeDefined();
  });

  it("hides the icon from assistive technology", () => {
    const { container } = render(<EmptyState title="Kosong" icon={<span>📭</span>} />);
    const icon = container.querySelector('[aria-hidden="true"]');
    expect(icon).not.toBeNull();
    expect(icon).toHaveTextContent("📭");
  });

  it("renders only the title when no optional props are given", () => {
    const { container } = render(<EmptyState title="Tidak ada hasil" />);
    expect(screen.getByText("Tidak ada hasil")).toBeDefined();
    expect(container.querySelectorAll("p")).toHaveLength(1);
  });

  it("supports left alignment without adding roles", () => {
    render(<EmptyState title="Belum ada data" align="left" />);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });
});
