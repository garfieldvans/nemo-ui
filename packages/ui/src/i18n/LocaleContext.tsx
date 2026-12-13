import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

export type Locale = "en-US" | "id-ID";

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: LocaleDictionary;
}

export interface LocaleDictionary {
  close: string;
  clearInput: string;
  clearTextarea: string;
  notifications: string;
  closeNotification: string;
  paginationLabel: string;
  firstPage: string;
  previousPage: string;
  nextPage: string;
  lastPage: string;
  page: (page: number | string) => string;
  pageOf: (current: number, total: number) => string;
  previousMonth: string;
  nextMonth: string;
  openCalendar: string;
  closeCalendar: string;
  openOptions: string;
  closeOptions: string;
  openDropdown: string;
  closeDropdown: string;
  clearSelection: string;
  selectAllRows: string;
  selectRow: (key: string) => string;
  clearDate: string;
  clearDateRange: string;
  selectDate: string;
  selectDateRange: string;
  removeOption: (label: string) => string;
  rowsOnPage: (count: number, current: number, total: number) => string;
  removeFile: (name: string) => string;
  uploadProgress: (progress: number) => string;
  uploadProgressLabel: (name: string) => string;
  uploadDone: string;
  uploadFailed: string;
  dropText: string;
}

const enUS: LocaleDictionary = {
  close: "Close",
  clearInput: "Clear input",
  clearTextarea: "Clear textarea",
  notifications: "Notifications",
  paginationLabel: "Pagination",
  closeNotification: "Close notification",
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
  page: (page) => `Page ${page}`,
  pageOf: (current, total) => `Page ${current} of ${total}`,
  previousMonth: "Previous month",
  nextMonth: "Next month",
  openCalendar: "Open calendar",
  closeCalendar: "Close calendar",
  openOptions: "Open options",
  closeOptions: "Close options",
  openDropdown: "Open dropdown",
  closeDropdown: "Close dropdown",
  clearSelection: "Clear selection",
  selectAllRows: "Select all rows",
  selectRow: (key) => `Select row ${key}`,
  clearDate: "Clear date",
  clearDateRange: "Clear date range",
  selectDate: "Select date",
  selectDateRange: "Select date range",
  removeOption: (label) => `Remove ${label}`,
  rowsOnPage: (count, current, total) => `${count} rows · page ${current} of ${total}`,
  removeFile: (name) => `Remove ${name}`,
  uploadProgress: (progress) => `Uploading ${progress}%`,
  uploadProgressLabel: (name) => `Upload progress ${name}`,
  uploadDone: "Done",
  uploadFailed: "Upload failed",
  dropText: "Drag files here or click to choose",
};

const idID: LocaleDictionary = {
  close: "Tutup",
  clearInput: "Bersihkan input",
  clearTextarea: "Bersihkan textarea",
  notifications: "Notifikasi",
  paginationLabel: "Navigasi halaman",
  closeNotification: "Tutup notifikasi",
  firstPage: "Halaman pertama",
  previousPage: "Halaman sebelumnya",
  nextPage: "Halaman berikutnya",
  lastPage: "Halaman terakhir",
  page: (page) => `Halaman ${page}`,
  pageOf: (current, total) => `Halaman ${current} dari ${total}`,
  previousMonth: "Bulan sebelumnya",
  nextMonth: "Bulan berikutnya",
  openCalendar: "Buka kalender",
  closeCalendar: "Tutup kalender",
  openOptions: "Buka daftar opsi",
  closeOptions: "Tutup daftar opsi",
  openDropdown: "Buka dropdown",
  closeDropdown: "Tutup dropdown",
  clearSelection: "Hapus pilihan",
  selectAllRows: "Pilih semua baris",
  selectRow: (key) => `Pilih baris ${key}`,
  clearDate: "Hapus tanggal",
  clearDateRange: "Hapus rentang tanggal",
  selectDate: "Pilih tanggal",
  selectDateRange: "Pilih rentang tanggal",
  removeOption: (label) => `Hapus ${label}`,
  rowsOnPage: (count, current, total) => `${count} baris · halaman ${current} dari ${total}`,
  removeFile: (name) => `Hapus ${name}`,
  uploadProgress: (progress) => `Mengunggah ${progress}%`,
  uploadProgressLabel: (name) => `Progres unggah ${name}`,
  uploadDone: "Selesai",
  uploadFailed: "Gagal diunggah",
  dropText: "Tarik file ke sini atau klik untuk memilih",
};

export const dictionaries: Record<Locale, LocaleDictionary> = {
  "en-US": enUS,
  "id-ID": idID,
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en-US",
  setLocale: () => {},
  t: enUS,
});

export interface LocaleProviderProps {
  children?: ReactNode;
  /** Locale awal. Default `"en-US"`. */
  locale?: Locale;
  /** Locale terkontrol. Bila diisi, `setLocale` dari konteks tidak mengubah state internal. */
  value?: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

export function LocaleProvider({
  children,
  locale: defaultLocale = "en-US",
  value,
  onLocaleChange,
}: LocaleProviderProps): ReactElement {
  const [localeState, setLocaleState] = useState<Locale>(defaultLocale);
  const locale = value ?? localeState;

  const contextValue = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: (next: Locale) => {
        if (value === undefined) setLocaleState(next);
        onLocaleChange?.(next);
      },
      t: dictionaries[locale],
    }),
    [locale, value, onLocaleChange],
  );

  return <LocaleContext.Provider value={contextValue}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
