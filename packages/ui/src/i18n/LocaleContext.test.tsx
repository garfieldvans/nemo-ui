import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { LocaleProvider, useLocale, type Locale } from "./LocaleContext";
import { Pagination } from "../components/Pagination/Pagination";
import { Modal } from "../components/Modal/Modal";

function LocaleSwitcherProbe() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="close">{t.close}</span>
      <button type="button" onClick={() => setLocale(locale === "en-US" ? "id-ID" : "en-US")}>
        Ganti bahasa
      </button>
    </div>
  );
}

describe("LocaleProvider", () => {
  it("default ke en-US tanpa provider terpisah", () => {
    render(
      <LocaleProvider>
        <LocaleSwitcherProbe />
      </LocaleProvider>,
    );

    expect(screen.getByTestId("locale")).toHaveTextContent("en-US");
    expect(screen.getByTestId("close")).toHaveTextContent("Close");
  });

  it("bisa switch ke id-ID lewat setLocale", () => {
    render(
      <LocaleProvider>
        <LocaleSwitcherProbe />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Ganti bahasa" }));

    expect(screen.getByTestId("locale")).toHaveTextContent("id-ID");
    expect(screen.getByTestId("close")).toHaveTextContent("Tutup");
  });

  it("label internal komponen ikut locale en-US secara default", () => {
    render(
      <LocaleProvider>
        <Pagination pageCount={3} />
      </LocaleProvider>,
    );

    expect(screen.getByRole("button", { name: "First page" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Page 2" })).toBeDefined();
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeDefined();
  });

  it("label internal komponen ikut locale id-ID bila dipasang", () => {
    render(
      <LocaleProvider locale={"id-ID" as Locale}>
        <Pagination pageCount={3} />
        <Modal open onOpenChange={() => {}} title="Judul">
          Isi
        </Modal>
      </LocaleProvider>,
    );

    expect(screen.getByRole("button", { name: "Halaman pertama" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Tutup" })).toBeDefined();
  });

  it("locale terkontrol lewat prop value tidak berubah oleh setLocale internal", () => {
    render(
      <LocaleProvider value="en-US">
        <LocaleSwitcherProbe />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Ganti bahasa" }));

    expect(screen.getByTestId("locale")).toHaveTextContent("en-US");
  });
});
