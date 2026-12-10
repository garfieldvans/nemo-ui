import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import { Accordion } from "./Accordion";
import type { AccordionItem } from "./Accordion.types";

const items: AccordionItem[] = [
  { value: "akun", title: "Akun", content: <p>Pengaturan akun pengguna.</p> },
  { value: "tagihan", title: "Tagihan", content: <p>Detail tagihan bulanan.</p> },
  { value: "arsip", title: "Arsip", disabled: true, content: <p>Konten arsip.</p> },
];

const header = (name: string) => screen.getByRole("button", { name });

describe("Accordion", () => {
  it("renders headers collapsed by default with panels hidden", () => {
    render(<Accordion items={items} />);
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");
    // Panel tertutup punya atribut `hidden` & tidak masuk accessibility tree,
    // jadi diambil lewat aria-controls alih-alih query role.
    const panelId = header("Akun").getAttribute("aria-controls");
    expect(document.getElementById(panelId as string)).toHaveAttribute("hidden");
    expect(screen.getByText("Pengaturan akun pengguna.")).toBeDefined();
  });

  it("opens a panel on click and closes the previously open one in single mode", () => {
    render(<Accordion items={items} />);
    fireEvent.click(header("Akun"));
    expect(header("Akun")).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Akun" })).not.toHaveAttribute("hidden");

    fireEvent.click(header("Tagihan"));
    expect(header("Tagihan")).toHaveAttribute("aria-expanded", "true");
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the open panel on second click when collapsible (default)", () => {
    render(<Accordion items={items} />);
    fireEvent.click(header("Akun"));
    fireEvent.click(header("Akun"));
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the open panel when collapsible is false", () => {
    render(<Accordion items={items} collapsible={false} />);
    fireEvent.click(header("Akun"));
    fireEvent.click(header("Akun"));
    expect(header("Akun")).toHaveAttribute("aria-expanded", "true");
  });

  it("allows multiple open panels when multiple is true", () => {
    render(<Accordion items={items} multiple />);
    fireEvent.click(header("Akun"));
    fireEvent.click(header("Tagihan"));
    expect(header("Akun")).toHaveAttribute("aria-expanded", "true");
    expect(header("Tagihan")).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(header("Akun"));
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");
    expect(header("Tagihan")).toHaveAttribute("aria-expanded", "true");
  });

  it("opens defaultValue panels initially", () => {
    render(<Accordion items={items} defaultValue={["tagihan"]} />);
    expect(header("Tagihan")).toHaveAttribute("aria-expanded", "true");
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");
  });

  it("supports controlled value and calls onChange with the next values", () => {
    const onChange = vi.fn();
    const { rerender } = render(<Accordion items={items} value={[]} onChange={onChange} />);
    fireEvent.click(header("Akun"));
    expect(onChange).toHaveBeenCalledWith(["akun"]);
    // Controlled: belum berubah sampai parent update value.
    expect(header("Akun")).toHaveAttribute("aria-expanded", "false");

    rerender(<Accordion items={items} value={["akun"]} onChange={onChange} />);
    expect(header("Akun")).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(header("Akun"));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it("does not toggle a disabled item", () => {
    const onChange = vi.fn();
    render(<Accordion items={items} onChange={onChange} />);
    const disabled = header("Arsip");
    expect(disabled).toBeDisabled();
    fireEvent.click(disabled);
    expect(onChange).not.toHaveBeenCalled();
    expect(disabled).toHaveAttribute("aria-expanded", "false");
  });

  it("wires header and panel aria attributes", () => {
    render(<Accordion items={items} defaultValue={["akun"]} />);
    const button = header("Akun");
    const panelId = button.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    const panel = document.getElementById(panelId as string);
    expect(panel).not.toBeNull();
    expect(panel).toHaveAttribute("role", "region");
    expect(panel).toHaveAttribute("aria-labelledby", button.id);
  });
});
