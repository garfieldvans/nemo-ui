import { useState } from "react";
import {
  Accordion,
  Breadcrumb,
  Button,
  Menu,
  Pagination,
  Stack,
  Stepper,
  Tabs,
  type AccordionItem,
  type BreadcrumbItem,
  type StepperStep,
} from "@nemo-ui/ui";
import type { ComponentDoc } from "./types";

const tabItems = [
  {
    value: "ringkasan",
    label: "Ringkasan",
    content: <p style={{ margin: 0 }}>Ringkasan aktivitas project minggu ini.</p>,
  },
  {
    value: "anggota",
    label: "Anggota",
    content: <p style={{ margin: 0 }}>Andi (Admin), Budi (Editor), Citra (Viewer).</p>,
  },
  {
    value: "setelan",
    label: "Setelan",
    disabled: true,
    content: <p style={{ margin: 0 }}>Pengaturan project.</p>,
  },
];

function PaginationDemo() {
  const [page, setPage] = useState(2);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
      <Pagination page={page} pageCount={12} onChange={setPage} />
      <span style={{ fontSize: 13, opacity: 0.75 }}>Halaman {page} dari 12</span>
    </div>
  );
}

function ScrollDemoContent() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index} className="site-p" style={{ margin: 0 }}>
          Baris {index + 1} — gulir halaman ini ke bawah untuk melihat tombol muncul.
        </p>
      ))}
    </div>
  );
}

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Project", href: "#project" },
  { label: "Pengaturan" },
];

const accordionItems: AccordionItem[] = [
  {
    value: "akun",
    title: "Akun",
    content: <p style={{ margin: 0 }}>Kelola nama, email, dan preferensi akun pengguna.</p>,
  },
  {
    value: "tagihan",
    title: "Tagihan",
    content: <p style={{ margin: 0 }}>Lihat riwayat pembayaran dan invoice bulanan.</p>,
  },
  {
    value: "keamanan",
    title: "Keamanan",
    content: <p style={{ margin: 0 }}>Ubah kata sandi dan aktifkan autentikasi dua faktor.</p>,
  },
];

function AccordionControlledDemo() {
  const [value, setValue] = useState<string[]>(["akun"]);

  return <Accordion items={accordionItems} value={value} onChange={setValue} />;
}

const stepperSteps: StepperStep[] = [
  { label: "Profil", description: "Data diri dan kontak" },
  { label: "Alamat", description: "Alamat pengiriman" },
  { label: "Pembayaran", description: "Metode pembayaran" },
  { label: "Selesai" },
];

function StepperControlledDemo() {
  const [current, setCurrent] = useState(1);

  return (
    <Stack direction="column" spacing={3}>
      <Stepper steps={stepperSteps} current={current} onChange={setCurrent} />
      <span style={{ fontSize: 13, opacity: 0.75 }}>
        Langkah aktif: {String(stepperSteps[current]?.label ?? "—")} (index {current})
      </span>
    </Stack>
  );
}

function MenuDemo() {
  const [view, setView] = useState("web");
  const views = [
    { value: "web", label: "Tampilan web" },
    { value: "list", label: "Tampilan daftar" },
    { value: "board", label: "Tampilan board" },
  ];

  return (
    <Menu
      trigger={
        <Button variant="outlined">{views.find((item) => item.value === view)?.label}</Button>
      }
      ariaLabel="Pilih tampilan"
    >
      {views.map((item) => (
        <Menu.Item key={item.value} label={item.label} onSelect={() => setView(item.value)} />
      ))}
      <Menu.Divider />
      <Menu.Item label="Reset ke default" disabled />
    </Menu>
  );
}

export const navigationDocs: ComponentDoc[] = [
  {
    slug: "tabs",
    name: "Tabs",
    group: "Navigation",
    summary:
      "Membagi konten terkait menjadi beberapa panel yang bisa dipilih, dengan navigasi keyboard panah.",
    examples: [
      {
        id: "line",
        title: "Line",
        code: `const items = [
  { value: "ringkasan", label: "Ringkasan", content: <p>Ringkasan project.</p> },
  { value: "anggota", label: "Anggota", content: <p>Daftar anggota.</p> },
  { value: "setelan", label: "Setelan", disabled: true },
];

<Tabs items={items} defaultValue="ringkasan" ariaLabel="Info project" />`,
        stack: true,
        preview: <Tabs items={tabItems} defaultValue="ringkasan" ariaLabel="Info project" />,
      },
      {
        id: "pill",
        title: "Pill",
        code: `<Tabs
  items={items}
  defaultValue="ringkasan"
  variant="pill"
  ariaLabel="Info project (pill)"
/>`,
        stack: true,
        preview: (
          <Tabs
            items={tabItems}
            defaultValue="ringkasan"
            variant="pill"
            ariaLabel="Info project (pill)"
          />
        ),
      },
      {
        id: "controlled",
        title: "Controlled",
        code: `const [value, setValue] = useState("ringkasan");

<Tabs
  items={items}
  value={value}
  onChange={setValue}
  size="sm"
  ariaLabel="Info project"
/>`,
        stack: true,
        preview: (
          <Tabs
            items={tabItems}
            defaultValue="anggota"
            size="sm"
            ariaLabel="Info project (small)"
          />
        ),
      },
    ],
    props: [
      {
        name: "items",
        type: "TabsItem[]",
        description: "Daftar tab: value, label, content opsional, dan disabled opsional.",
      },
      {
        name: "value",
        type: "string",
        description: "Tab aktif untuk mode controlled.",
      },
      {
        name: "defaultValue",
        type: "string",
        description: "Tab aktif awal; default item pertama yang tidak disabled.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "Dipanggil saat tab berubah.",
      },
      {
        name: "variant",
        type: '"line" | "pill"',
        default: '"line"',
        description: "Gaya tablist.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "Ukuran tab.",
      },
      {
        name: "ariaLabel",
        type: "string",
        description: "Nama aksesibel tablist.",
      },
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "Navigation",
    summary:
      "Navigasi halaman dengan jendela nomor di sekitar halaman aktif dan tombol lompat ke awal/akhir.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        code: `const [page, setPage] = useState(2);

<Pagination page={page} pageCount={12} onChange={setPage} />`,
        preview: <PaginationDemo />,
      },
      {
        id: "uncontrolled",
        title: "Uncontrolled",
        code: `<Pagination defaultPage={1} pageCount={5} size="sm" />
<Pagination defaultPage={8} pageCount={12} siblingCount={2} />`,
        stack: true,
        preview: (
          <>
            <Pagination defaultPage={1} pageCount={5} size="sm" />
            <Pagination defaultPage={8} pageCount={12} siblingCount={2} />
          </>
        ),
      },
    ],
    props: [
      {
        name: "page",
        type: "number",
        description: "Halaman aktif (1-based) untuk mode controlled.",
      },
      {
        name: "defaultPage",
        type: "number",
        default: "1",
        description: "Halaman aktif awal untuk mode uncontrolled.",
      },
      {
        name: "pageCount",
        type: "number",
        description: "Jumlah total halaman.",
      },
      {
        name: "onChange",
        type: "(page: number) => void",
        description: "Dipanggil saat halaman berubah.",
      },
      {
        name: "siblingCount",
        type: "number",
        default: "1",
        description: "Jumlah nomor di kiri dan kanan halaman aktif.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "Ukuran tombol halaman.",
      },
      {
        name: "ariaLabel",
        type: "string",
        default: '"Navigasi halaman"',
        description: "Nama aksesibel navigasi.",
      },
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    group: "Navigation",
    summary:
      "Menu aksi yang muncul dari tombol trigger, dengan navigasi keyboard dan item divider.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        code: `const [view, setView] = useState("web");

<Menu
  trigger={<Button variant="outlined">Tampilan web</Button>}
  ariaLabel="Pilih tampilan"
>
  <Menu.Item label="Tampilan web" onSelect={() => setView("web")} />
  <Menu.Item label="Tampilan daftar" onSelect={() => setView("list")} />
  <Menu.Item label="Tampilan board" onSelect={() => setView("board")} />
  <Menu.Divider />
  <Menu.Item label="Reset ke default" disabled />
</Menu>`,
        preview: <MenuDemo />,
      },
      {
        id: "as-child",
        title: "asChild",
        code: `<Menu
  asChild
  trigger={
    <a href="#tampilan" style={{ color: "inherit", textDecoration: "underline" }}>
      Tampilan web
    </a>
  }
  ariaLabel="Pilih tampilan"
>
  <Menu.Item label="Tampilan daftar" />
  <Menu.Item label="Tampilan board" />
</Menu>`,
        preview: (
          <Menu
            asChild
            trigger={
              <a href="#tampilan" style={{ color: "inherit", textDecoration: "underline" }}>
                Tampilan web
              </a>
            }
            ariaLabel="Pilih tampilan (asChild)"
          >
            <Menu.Item label="Tampilan daftar" />
            <Menu.Item label="Tampilan board" />
          </Menu>
        ),
      },
    ],
    props: [
      {
        name: "trigger",
        type: "ReactNode",
        description:
          "Konten trigger; string dirender sebagai tombol internal, elemen dirender apa adanya di dalam host tipis.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description:
          "Jadikan trigger sendiri sebagai elemen trigger tanpa wrapper; ref dan handler klik milik trigger tetap dipertahankan.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Isi list: Menu.Item, Menu.Divider, atau elemen lain.",
      },
      {
        name: "open",
        type: "boolean",
        description: "Status controlled; tanpa ini menu mengelola state sendiri.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Dipanggil saat menu dibuka/ditutup.",
      },
      {
        name: "placement",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"bottom"',
        description: "Posisi list relatif terhadap trigger.",
      },
      {
        name: "offset",
        type: "number",
        default: "8",
        description: "Jarak list dari trigger (px).",
      },
      {
        name: "ariaLabel",
        type: "string",
        description: "Nama aksesibel list (role=menu).",
      },
    ],
    sections: [
      {
        title: "Menu.Item",
        rows: [
          {
            name: "label",
            type: "ReactNode",
            description: "Teks item.",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "Ikon di sisi kiri item.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Menonaktifkan item.",
          },
          {
            name: "onSelect",
            type: "() => void",
            description: "Dipanggil saat item dipilih (klik, Enter, atau Space).",
          },
        ],
      },
      {
        title: "Menu.Divider",
        rows: [
          {
            name: "—",
            type: "—",
            description: "Garis pemisah antar kelompok item.",
          },
        ],
      },
    ],
  },
  {
    slug: "scroll-to-top",
    name: "ScrollToTop",
    group: "Navigation",
    summary:
      "Tombol mengambang yang muncul setelah halaman digulir dan mengembalikan tampilan ke atas.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Tombol hanya dirender saat posisi gulir melewati `threshold`, lalu menggulir jendela kembali ke atas dengan animasi halus. Karena komponen ini bekerja pada jendela, halaman dokumentasi memakai satu instance global di pojok kanan bawah — gulir halaman ini untuk melihatnya.",
        code: `<ScrollToTop threshold={400} />

// Varian label & posisi
<ScrollToTop showLabel position="bottom-center" size="lg" />`,
        preview: <ScrollDemoContent />,
      },
    ],
    props: [
      {
        name: "threshold",
        type: "number",
        default: "400",
        description: "Jarak gulir minimum (px) sebelum tombol tampil.",
      },
      {
        name: "position",
        type: '"bottom-right" | "bottom-left" | "bottom-center"',
        default: '"bottom-right"',
        description: "Sudut tempat tombol menempel.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "Ukuran tombol.",
      },
      {
        name: "label",
        type: "string",
        default: '"Kembali ke atas"',
        description: "Nama aksesibel tombol; jadi teks terlihat bila `showLabel` aktif.",
      },
      {
        name: "showLabel",
        type: "boolean",
        default: "false",
        description: "Menampilkan teks label di samping ikon.",
      },
      {
        name: "smooth",
        type: "boolean",
        default: "true",
        description: "Gulir halus; otomatis dimatikan bila pengguna memilih reduced motion.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Ikon kustom menggantikan panah bawaan.",
      },
      {
        name: "onClick",
        type: "() => void",
        description: "Dipanggil setiap tombol diklik, setelah gulir dimulai.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk tombol.",
      },
    ],
    notes: [
      "Tombol ini dipakai di seluruh playground ini (sudut kanan bawah, `threshold={600}`) sejak diimpor langsung dari `@nemo-ui/ui`.",
      "Komponen ini memantau guliran jendela (bukan container tertentu) dan hanya dirender ketika melewati `threshold`, sehingga tidak meninggalkan tab stop tersembunyi.",
      "Animasi masuk dan gulir halus otomatis dimatikan bila pengguna mengaktifkan prefers-reduced-motion.",
    ],
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    group: "Navigation",
    summary:
      "Jejak navigasi hierarkis untuk menunjukkan posisi pengguna di dalam struktur halaman.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Item terakhir selalu menjadi halaman saat ini: dirender sebagai teks dengan aria-current=\"page\", bukan link — href miliknya diabaikan.",
        code: `const items = [
  { label: "Beranda", href: "/" },
  { label: "Project", href: "/project" },
  { label: "Pengaturan" },
];

<Breadcrumb items={items} ariaLabel="Jejak navigasi" />`,
        preview: <Breadcrumb items={breadcrumbItems} ariaLabel="Jejak navigasi" />,
      },
      {
        id: "sizes",
        title: "Ukuran & pemisah",
        code: `<Breadcrumb items={items} size="sm" />
<Breadcrumb items={items} separator="/" />`,
        stack: true,
        preview: (
          <>
            <Breadcrumb items={breadcrumbItems} size="sm" ariaLabel="Jejak navigasi kecil" />
            <Breadcrumb items={breadcrumbItems} separator="/" ariaLabel="Jejak navigasi slash" />
          </>
        ),
      },
      {
        id: "buttons",
        title: "Tanpa href (tombol)",
        description:
          "Item tanpa href dirender sebagai tombol untuk navigasi SPA lewat onClick.",
        code: `const items = [
  { label: "Beranda", onClick: () => go("/") },
  { label: "Project", onClick: () => go("/project") },
  { label: "Pengaturan" },
];

<Breadcrumb items={items} />`,
        preview: (
          <Breadcrumb
            items={[
              { label: "Beranda", onClick: () => undefined },
              { label: "Project", onClick: () => undefined },
              { label: "Pengaturan" },
            ]}
            ariaLabel="Jejak navigasi tombol"
          />
        ),
      },
    ],
    props: [
      {
        name: "items",
        type: "BreadcrumbItem[]",
        description: "Daftar item: label, href opsional, onClick opsional, dan disabled opsional.",
      },
      {
        name: "separator",
        type: "ReactNode",
        default: '"›"',
        description: "Pemisah visual antar-item; selalu dirender aria-hidden.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "Ukuran teks dan jarak item.",
      },
      {
        name: "ariaLabel",
        type: "string",
        default: '"Breadcrumb"',
        description: "Nama aksesibel elemen nav.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk nav.",
      },
    ],
    notes: [
      "Struktur yang dirender adalah nav > ol > li, jadi urutan jejak tetap terbaca sebagai daftar oleh screen reader.",
      "Item disabled yang memakai href tetap dapat diklik secara visual-semantik lewat aria-disabled; saring navigasinya di onClick bila perlu.",
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    group: "Navigation",
    summary:
      "Panel disclosure yang bisa dibuka-tutup per bagian, cocok untuk FAQ dan pengaturan berkelompok.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Secara default hanya satu panel terbuka dalam satu waktu, dan panel yang sedang terbuka boleh diklik lagi untuk menutupnya.",
        code: `const items = [
  { value: "akun", title: "Akun", content: <p>Kelola nama dan email.</p> },
  { value: "tagihan", title: "Tagihan", content: <p>Riwayat pembayaran.</p> },
  { value: "keamanan", title: "Keamanan", content: <p>Kata sandi dan 2FA.</p> },
];

<Accordion items={items} defaultValue={["akun"]} />`,
        stack: true,
        preview: (
          <div style={{ maxWidth: 560, width: "100%" }}>
            <Accordion items={accordionItems} defaultValue={["akun"]} />
          </div>
        ),
      },
      {
        id: "multiple",
        title: "Multiple & plain",
        code: `<Accordion items={items} multiple defaultValue={["akun", "tagihan"]} />
<Accordion items={items} variant="plain" defaultValue={["akun"]} />`,
        stack: true,
        preview: (
          <div style={{ display: "grid", gap: 24, maxWidth: 560, width: "100%" }}>
            <Accordion items={accordionItems} multiple defaultValue={["akun", "tagihan"]} />
            <Accordion items={accordionItems} variant="plain" defaultValue={["akun"]} />
          </div>
        ),
      },
      {
        id: "controlled",
        title: "Controlled",
        code: `const [value, setValue] = useState<string[]>(["akun"]);

<Accordion items={items} value={value} onChange={setValue} />`,
        stack: true,
        preview: (
          <div style={{ maxWidth: 560, width: "100%" }}>
            <AccordionControlledDemo />
          </div>
        ),
      },
    ],
    props: [
      {
        name: "items",
        type: "AccordionItem[]",
        description: "Daftar panel: value unik, title, content opsional, dan disabled opsional.",
      },
      {
        name: "value",
        type: "string[]",
        description: "Nilai panel yang terbuka untuk mode controlled.",
      },
      {
        name: "defaultValue",
        type: "string[]",
        description: "Panel yang terbuka awal saat uncontrolled.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        description: "Dipanggil dengan daftar value terbuka setiap panel berubah.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Izinkan lebih dari satu panel terbuka; nonaktif berarti maksimal satu.",
      },
      {
        name: "collapsible",
        type: "boolean",
        default: "true",
        description: "Boleh menutup panel yang sedang terbuka pada mode single.",
      },
      {
        name: "variant",
        type: '"bordered" | "plain"',
        default: '"bordered"',
        description: "Gaya border antar panel.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk container accordion.",
      },
    ],
    notes: [
      "Header setiap panel adalah tombol di dalam h3 dengan aria-expanded dan aria-controls; panel memakai role=\"region\" dan atribut hidden saat tertutup.",
      "Panel tertutup tetap berada di DOM (atribut hidden), jadi kontennya tidak ikut terbaca screen reader saat tertutup — berbeda dari unmount penuh.",
      "Pada mode controlled tanpa multiple, kirim array berisi maksimal satu value; Accordion tidak memangkas array yang kamu kirim.",
    ],
  },
  {
    slug: "stepper",
    name: "Stepper",
    group: "Navigation",
    summary:
      "Indikator langkah berurutan untuk wizard dan alur checkout, dengan status lengkap, aktif, dan mendatang.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Status diturunkan dari current (0-based): index lebih kecil = complete, sama = current, lebih besar = upcoming.",
        code: `const steps = [
  { label: "Profil", description: "Data diri dan kontak" },
  { label: "Alamat", description: "Alamat pengiriman" },
  { label: "Pembayaran", description: "Metode pembayaran" },
  { label: "Selesai" },
];

<Stepper steps={steps} defaultCurrent={1} />`,
        stack: true,
        preview: <Stepper steps={stepperSteps} defaultCurrent={1} />,
      },
      {
        id: "controlled",
        title: "Controlled — klik langkah selesai",
        description:
          "Hanya langkah complete yang menjadi tombol; klik memanggil onChange untuk kembali ke langkah itu. Langkah current dan upcoming bukan kontrol.",
        code: `const [current, setCurrent] = useState(1);

<Stepper steps={steps} current={current} onChange={setCurrent} />`,
        stack: true,
        preview: <StepperControlledDemo />,
      },
      {
        id: "vertical",
        title: "Vertikal & status error",
        code: `<Stepper steps={steps} defaultCurrent={1} orientation="vertical" />

<Stepper
  steps={[
    { label: "Profil" },
    { label: "Alamat", status: "error" },
    { label: "Pembayaran" },
  ]}
  current={1}
/>`,
        stack: true,
        preview: (
          <>
            <div style={{ maxWidth: 360, width: "100%" }}>
              <Stepper steps={stepperSteps} defaultCurrent={1} orientation="vertical" />
            </div>
            <Stepper
              steps={[
                { label: "Profil" },
                { label: "Alamat", description: "Alamat belum lengkap", status: "error" },
                { label: "Pembayaran" },
                { label: "Selesai" },
              ]}
              current={1}
            />
          </>
        ),
      },
    ],
    props: [
      {
        name: "steps",
        type: "StepperStep[]",
        description: "Daftar langkah: label, description opsional, dan status override opsional.",
      },
      {
        name: "current",
        type: "number",
        description: "Index langkah aktif (0-based) untuk mode controlled.",
      },
      {
        name: "defaultCurrent",
        type: "number",
        default: "0",
        description: "Index langkah aktif awal saat uncontrolled.",
      },
      {
        name: "onChange",
        type: "(current: number) => void",
        description: "Dipanggil saat langkah complete diklik untuk kembali ke sana.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Arah susunan langkah.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk daftar langkah.",
      },
    ],
    sections: [
      {
        title: "StepperStep",
        rows: [
          {
            name: "label",
            type: "ReactNode",
            description: "Nama langkah.",
          },
          {
            name: "description",
            type: "ReactNode",
            description: "Keterangan kecil di bawah label.",
          },
          {
            name: "status",
            type: '"complete" | "current" | "upcoming" | "error"',
            description: "Override status; tanpa ini status diturunkan dari index terhadap current.",
          },
        ],
      },
    ],
    notes: [
      "Langkah current diberi aria-current=\"step\". Atribut data-status pada li bisa dipakai untuk styling atau pengujian.",
      "Maju ke langkah berikutnya tidak dilakukan Stepper — pemanggil yang mengubah current lewat onChange atau state sendiri.",
    ],
  },
];
