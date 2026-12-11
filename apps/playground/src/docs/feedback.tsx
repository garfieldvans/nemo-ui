import {
  Alert,
  Button,
  Chip,
  EmptyState,
  Progress,
  Skeleton,
  Spinner,
  Stack,
  ToastProvider,
  useToast,
} from "@nemo-ui/ui";
import type { ComponentDoc } from "./types";

function ToastDemo() {
  const toast = useToast();

  return (
    <Stack direction="row" spacing={2} wrap align="center">
      <Button
        color="success"
        size="sm"
        onClick={() => toast.success("Tersimpan!", { message: "Perubahan sudah disimpan." })}
      >
        Success
      </Button>
      <Button
        color="error"
        size="sm"
        onClick={() =>
          toast.error("Gagal menyimpan", {
            message: "Coba lagi beberapa saat.",
            duration: 6000,
          })
        }
      >
        Error
      </Button>
      <Button
        color="warning"
        size="sm"
        onClick={() =>
          toast.warning("Hampir penuh", {
            message: "Bersihkan penyimpanan kamu.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outlined"
        size="sm"
        onClick={() => toast.info("Informasi", { message: "Tersedia pembaruan terbaru." })}
      >
        Info
      </Button>
      <Button variant="text" size="sm" onClick={() => toast.dismissAll()}>
        Tutup semua
      </Button>
    </Stack>
  );
}

function ToastQueueDemo() {
  const toast = useToast();

  return (
    <Button
      size="sm"
      onClick={() => {
        toast.success("Pertama", { message: "Langsung tampil.", duration: 2000 });
        toast.info("Kedua", { message: "Menunggu antrean.", duration: 2000 });
        toast.warning("Ketiga", { message: "Menunggu antrean.", duration: 2000 });
      }}
    >
      Tampilkan 3 toast
    </Button>
  );
}

export const feedbackDocs: ComponentDoc[] = [
  {
    slug: "alert",
    name: "Alert",
    group: "Feedback",
    summary: "Pesan kontekstual yang menonjol untuk status sukses, info, peringatan, atau error.",
    examples: [
      {
        id: "tones",
        title: "Tone",
        code: `<Alert tone="success" title="Berhasil disimpan">
  Perubahan terakhir sudah tersimpan.
</Alert>
<Alert tone="info" title="Info">Pembaruan baru tersedia.</Alert>
<Alert tone="warning" title="Perhatian" closable>
  Kuota kamu hampir habis.
</Alert>
<Alert tone="error" title="Gagal" closable>
  Terjadi kesalahan saat menyimpan.
</Alert>`,
        stack: true,
        preview: (
          <Stack direction="column" spacing={3}>
            <Alert tone="success" title="Berhasil disimpan">
              Perubahan terakhir sudah tersimpan.
            </Alert>
            <Alert tone="info" title="Info">
              Pembaruan baru tersedia.
            </Alert>
            <Alert tone="warning" title="Perhatian" closable>
              Kuota kamu hampir habis.
            </Alert>
            <Alert tone="error" title="Gagal" closable>
              Terjadi kesalahan saat menyimpan.
            </Alert>
          </Stack>
        ),
      },
      {
        id: "filled",
        title: "Filled & action",
        code: `<Alert tone="success" variant="filled" title="Berhasil disimpan">
  Perubahan tersimpan.
</Alert>
<Alert
  tone="error"
  variant="filled"
  title="Terjadi kesalahan"
  action={<Button size="sm" variant="text">Coba lagi</Button>}
>
  Gagal menyimpan data.
</Alert>`,
        stack: true,
        preview: (
          <>
            <Alert tone="success" variant="filled" title="Berhasil disimpan">
              Perubahan tersimpan.
            </Alert>
            <Alert
              tone="error"
              variant="filled"
              title="Terjadi kesalahan"
              action={
                <Button
                  size="sm"
                  variant="text"
                  style={{ color: "var(--nemo-neutral-0, #FFFFFF)" }}
                >
                  Coba lagi
                </Button>
              }
            >
              Gagal menyimpan data.
            </Alert>
          </>
        ),
      },
    ],
    props: [
      {
        name: "tone",
        type: '"success" | "info" | "warning" | "error"',
        description: "Nada pesan — menentukan ikon dan warna.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Isi pesan.",
      },
      {
        name: "title",
        type: "ReactNode",
        description: "Judul singkat di atas isi pesan.",
      },
      {
        name: "variant",
        type: '"surface" | "filled"',
        default: '"surface"',
        description: "Latar lembut atau penuh warna.",
      },
      {
        name: "closable",
        type: "boolean",
        default: "false",
        description: "Menampilkan tombol tutup.",
      },
      {
        name: "onClose",
        type: "() => void",
        description: "Dipanggil saat tombol tutup ditekan.",
      },
      {
        name: "action",
        type: "ReactNode",
        description: "Slot aksi di sisi kanan pesan.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Ikon kustom; default mengikuti tone.",
      },
      {
        name: "role",
        type: '"alert" | "status"',
        description: "Peran ARIA; default dipilih dari tone.",
      },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    group: "Feedback",
    summary: "Notifikasi sementara yang muncul di sudut layar, dipicu lewat hook useToast.",
    examples: [
      {
        id: "usage",
        title: "Pemakaian",
        description:
          "Bungkus aplikasi dengan ToastProvider sekali, lalu panggil useToast dari komponen mana pun di dalamnya.",
        code: `<ToastProvider placement="top-right" maxToasts={5}>
  <App />
</ToastProvider>

function Simpan() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.success("Tersimpan!", { message: "Perubahan sudah disimpan." })
      }
    >
      Simpan
    </Button>
  );
}`,
        stack: true,
        preview: <ToastDemo />,
      },
      {
        id: "queue",
        title: "Antrean satu-per-satu",
        description:
          "Dengan `queue`, hanya satu toast yang tampil pada satu waktu. Timer toast berikutnya baru berjalan saat ia benar-benar muncul, sehingga pesan tidak sempat kedaluwarsa saat masih menunggu. `maxToasts` membatasi total isi antrean dan membuang yang paling lama.",
        code: `<ToastProvider queue maxToasts={3}>
  <App />
</ToastProvider>

// Ketiganya dipanggil berurutan, tetapi tampil bergantian.
toast.success("Pertama");
toast.info("Kedua");
toast.warning("Ketiga");`,
        stack: true,
        preview: (
          <ToastProvider queue maxToasts={3}>
            <ToastQueueDemo />
          </ToastProvider>
        ),
      },
    ],
    props: [
      {
        name: "placement",
        type: '"top-right" | "top-left" | "top-center" | "bottom-right" | "bottom-left" | "bottom-center"',
        default: '"top-right"',
        description: "Posisi tumpukan toast di viewport (ToastProvider).",
      },
      {
        name: "maxToasts",
        type: "number",
        default: "5",
        description:
          "Jumlah toast yang disimpan; pada mode tumpuk berarti yang tampil sekaligus, pada mode antrean termasuk yang masih menunggu.",
      },
      {
        name: "queue",
        type: "boolean",
        default: "false",
        description:
          "Tampilkan satu toast sekaligus; sisanya menunggu dan naik setelah toast aktif ditutup (manual atau auto-dismiss).",
      },
    ],
    sections: [
      {
        title: "useToast",
        rows: [
          {
            name: "toast.show(options)",
            type: "(options: ToastOptions) => string",
            description: "Menampilkan toast dengan opsi lengkap; mengembalikan id.",
          },
          {
            name: "toast.success / info / warning / error",
            type: "(title, options?) => string",
            description: "Shortcut menampilkan toast dengan tone tertentu.",
          },
          {
            name: "toast.dismiss(id)",
            type: "(id: string) => void",
            description: "Menutup satu toast berdasarkan id.",
          },
          {
            name: "toast.dismissAll()",
            type: "() => void",
            description: "Menutup semua toast yang sedang tampil.",
          },
        ],
      },
      {
        title: "ToastOptions",
        rows: [
          {
            name: "title",
            type: "ReactNode",
            description: "Judul toast.",
          },
          {
            name: "message",
            type: "ReactNode",
            description: "Isi pesan pendukung.",
          },
          {
            name: "tone",
            type: '"success" | "info" | "warning" | "error"',
            default: '"info"',
            description: "Nada toast untuk toast.show.",
          },
          {
            name: "action",
            type: "ReactNode",
            description: "Slot aksi opsional.",
          },
          {
            name: "closable",
            type: "boolean",
            default: "true",
            description: "Menampilkan tombol tutup.",
          },
          {
            name: "duration",
            type: "number",
            default: "4000",
            description: "Durasi auto-close dalam ms. 0 = tidak menutup sendiri.",
          },
        ],
      },
    ],
    notes: [
      "Mode antrean (`queue`) cocok untuk notifikasi hasil aksi yang tidak boleh menumpuk; mode default menumpuk agar beberapa pesan bisa dibaca sekaligus.",
      "Pada mode antrean, auto-dismiss baru berjalan ketika toast naik ke posisi tampil, jadi pesan yang menunggu tidak hilang lebih dulu.",
    ],
  },
  {
    slug: "progress",
    name: "Progress",
    group: "Feedback",
    summary: "Indikator kemajuan berbentuk garis atau cincin, dengan mode indeterminate.",
    examples: [
      {
        id: "line",
        title: "Line",
        code: `<Progress value={45} />
<Progress value={72} showValue color="success" />
<Progress indeterminate />`,
        stack: true,
        preview: (
          <Stack direction="column" spacing={4}>
            <Progress value={45} />
            <Progress value={72} showValue color="success" />
            <Progress indeterminate />
          </Stack>
        ),
      },
      {
        id: "circle",
        title: "Circle",
        code: `<Progress variant="circle" value={68} showValue />
<Progress variant="circle" value={35} color="warning" showValue />
<Progress variant="circle" indeterminate color="success" />`,
        preview: (
          <>
            <Progress variant="circle" value={68} showValue />
            <Progress variant="circle" value={35} color="warning" showValue />
            <Progress variant="circle" indeterminate color="success" />
          </>
        ),
      },
    ],
    props: [
      {
        name: "value",
        type: "number",
        default: "0",
        description: "Nilai kemajuan saat ini.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Nilai maksimum.",
      },
      {
        name: "variant",
        type: '"line" | "circle"',
        default: '"line"',
        description: "Bentuk indikator.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "Ketebalan/ukuran indikator.",
      },
      {
        name: "color",
        type: '"primary" | "success" | "warning" | "error" | "neutral"',
        default: '"primary"',
        description: "Warna indikator.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        default: "false",
        description: "Animasi tanpa nilai pasti (mis. sedang memuat).",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Menampilkan persentase.",
      },
      {
        name: "label",
        type: "string",
        description: "Label aksesibel untuk indikator.",
      },
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    group: "Feedback",
    summary: "Placeholder abu-abu yang meniru bentuk konten selama data dimuat.",
    examples: [
      {
        id: "text",
        title: "Teks",
        code: `<Skeleton />
<Skeleton lines={3} animation="wave" />`,
        stack: true,
        preview: (
          <Stack direction="column" spacing={4}>
            <Skeleton />
            <Skeleton lines={3} animation="wave" />
          </Stack>
        ),
      },
      {
        id: "shapes",
        title: "Bentuk",
        code: `<Skeleton variant="circle" width={48} height={48} />
<Skeleton variant="rect" width={160} height={56} animation="wave" />`,
        preview: (
          <>
            <Skeleton variant="circle" width={48} height={48} />
            <Skeleton variant="rect" width={160} height={56} animation="wave" />
          </>
        ),
      },
    ],
    props: [
      {
        name: "variant",
        type: '"text" | "circle" | "rect"',
        default: '"text"',
        description: "Bentuk placeholder.",
      },
      {
        name: "width",
        type: "number | string",
        description: "Lebar elemen (angka = px).",
      },
      {
        name: "height",
        type: "number | string",
        description: "Tinggi elemen (angka = px).",
      },
      {
        name: "lines",
        type: "number",
        default: "1",
        description: "Jumlah baris untuk varian text.",
      },
      {
        name: "animation",
        type: '"pulse" | "wave" | "none"',
        default: '"pulse"',
        description: "Animasi loading.",
      },
      {
        name: "label",
        type: "string",
        description: "Teks untuk screen reader (aria-label).",
      },
    ],
  },
  {
    slug: "spinner",
    name: "Spinner",
    group: "Feedback",
    summary: "Indikator loading berputar untuk proses singkat.",
    examples: [
      {
        id: "sizes",
        title: "Ukuran",
        code: `<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`,
        preview: (
          <>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </>
        ),
      },
      {
        id: "colors",
        title: "Warna",
        code: `<Spinner color="primary" />
<Spinner color="success" />
<Spinner color="warning" />
<Spinner color="error" />
<Spinner color="neutral" />`,
        preview: (
          <>
            <Spinner color="primary" />
            <Spinner color="success" />
            <Spinner color="warning" />
            <Spinner color="error" />
            <Spinner color="neutral" />
          </>
        ),
      },
    ],
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "Ukuran spinner.",
      },
      {
        name: "color",
        type: '"primary" | "success" | "warning" | "error" | "neutral"',
        default: '"primary"',
        description: "Warna spinner.",
      },
      {
        name: "label",
        type: "string",
        description: "Label aksesibel (role=status).",
      },
    ],
  },
  {
    slug: "empty-state",
    name: "EmptyState",
    group: "Feedback",
    summary:
      "Placeholder presentasional untuk keadaan kosong — tidak ada data, tidak ada hasil pencarian, atau daftar yang masih kosong.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Cukup beri title dan description; slot action biasanya berisi <Button> untuk langkah berikutnya.",
        code: `<EmptyState
  title="Belum ada data"
  description="Data yang Anda cari akan muncul di sini setelah ditambahkan."
  action={<Button>Tambah data</Button>}
/>`,
        preview: (
          <EmptyState
            title="Belum ada data"
            description="Data yang Anda cari akan muncul di sini setelah ditambahkan."
            action={<Button>Tambah data</Button>}
          />
        ),
      },
      {
        id: "with-icon",
        title: "Dengan ikon",
        description:
          "Slot ikon selalu dibungkus aria-hidden — konten di sekitarnya (title/description) yang menyampaikan makna.",
        code: `<EmptyState
  icon={
    <svg width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
    </svg>
  }
  title="Kotak masuk kosong"
  description="Anda sudah membaca semua pesan."
/>`,
        preview: (
          <EmptyState
            icon={
              <svg
                width={48}
                height={48}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
              </svg>
            }
            title="Kotak masuk kosong"
            description="Anda sudah membaca semua pesan."
          />
        ),
      },
      {
        id: "left-aligned",
        title: "Rata kiri",
        code: `<EmptyState
  align="left"
  title="Tidak ada hasil"
  description="Coba ubah kata kunci atau filter pencarian Anda."
/>`,
        preview: (
          <EmptyState
            align="left"
            title="Tidak ada hasil"
            description="Coba ubah kata kunci atau filter pencarian Anda."
          />
        ),
      },
    ],
    props: [
      {
        name: "title",
        type: "ReactNode",
        description: "Judul utama — dirender sebagai teks tebal (bukan heading).",
      },
      {
        name: "description",
        type: "ReactNode",
        description: "Keterangan pendukung di bawah judul.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Ikon ilustrasi di atas judul, disembunyikan dari assistive technology.",
      },
      {
        name: "action",
        type: "ReactNode",
        description: "Slot aksi di bawah deskripsi, misalnya <Button>Tambah data</Button>.",
      },
      {
        name: "align",
        type: '"center" | "left"',
        default: '"center"',
        description: "Perataan konten.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk container.",
      },
    ],
    notes: [
      'EmptyState sengaja tidak memasang role — halaman pemanggil yang memutuskan apakah keadaan ini perlu diumumkan (mis. role="status" pada wrapper).',
      "Judul juga bukan heading, jadi hierarki heading halaman tidak terganggu; bungkus dengan elemen heading sendiri bila EmptyState adalah konten utama halaman.",
    ],
  },
  {
    slug: "chip",
    name: "Chip",
    group: "Feedback",
    summary:
      "Pill label pendek yang reuse warna Badge — bisa presentational, bisa diklik, dan bisa dihapus dengan tombol (×) berlabel aksesibel.",
    examples: [
      {
        id: "basic",
        title: "Dasar",
        description:
          "Tanpa onClick dan onRemove, Chip bersifat presentational seperti Badge — labelnya berupa teks biasa, bukan <button> palsu.",
        code: `<Chip>Desain</Chip>
<Chip color="success" variant="outlined">Terverifikasi</Chip>
<Chip color="neutral" size="sm">react</Chip>`,
        stack: false,
        preview: (
          <Stack direction="row" spacing={2} wrap>
            <Chip>Desain</Chip>
            <Chip color="success" variant="outlined">
              Terverifikasi
            </Chip>
            <Chip color="neutral" size="sm">
              react
            </Chip>
          </Stack>
        ),
      },
      {
        id: "removable",
        title: "Bisa dihapus",
        description:
          'onRemove menampilkan tombol (×) sebagai sibling terpisah dari label — klik hapus tidak ikut memilih chip. Nama aksesibelnya diambil dari removeLabel, atau otomatis "Hapus <label>" bila children berupa string.',
        code: `<Chip onRemove={() => {}}>Desain</Chip>
<Chip onRemove={() => {}} removeLabel="Hapus filter React">
  React
</Chip>`,
        stack: false,
        preview: (
          <Stack direction="row" spacing={2} wrap>
            <Chip onRemove={() => {}}>Desain</Chip>
            <Chip onRemove={() => {}} removeLabel="Hapus filter React">
              React
            </Chip>
          </Stack>
        ),
      },
      {
        id: "clickable",
        title: "Bisa diklik & disabled",
        code: `<Chip onClick={() => {}}>Semua</Chip>
<Chip disabled onRemove={() => {}}>Desain</Chip>`,
        stack: false,
        preview: (
          <Stack direction="row" spacing={2} wrap>
            <Chip onClick={() => {}}>Semua</Chip>
            <Chip disabled onRemove={() => {}}>
              Desain
            </Chip>
          </Stack>
        ),
      },
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Label chip.",
      },
      {
        name: "color",
        type: '"primary" | "secondary" | "success" | "warning" | "error" | "neutral"',
        default: '"primary"',
        description: "Warna chip — reuse skala warna Badge.",
      },
      {
        name: "variant",
        type: '"filled" | "outlined"',
        default: '"filled"',
        description: "Latar penuh warna atau transparan dengan border berwarna.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "Ukuran chip.",
      },
      {
        name: "onClick",
        type: "() => void",
        description:
          'Bila diisi, label chip dirender sebagai <button type="button"> dan bisa diklik; tanpa onClick chip presentational.',
      },
      {
        name: "onRemove",
        type: "() => void",
        description: "Bila diisi, tombol hapus (×) muncul di samping label.",
      },
      {
        name: "removeLabel",
        type: "string",
        description:
          'Nama aksesibel tombol hapus. Default "Hapus <label>" dari children string; isi eksplisit bila label chip ambigu.',
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Menonaktifkan klik chip dan tombol hapus.",
      },
      {
        name: "className / style",
        type: "string · CSSProperties",
        description: "Penyesuaian tampilan tambahan untuk wrapper chip.",
      },
    ],
    notes: [
      "Chip tidak pernah merender <button> di dalam <button>: wrapper luar selalu <span>, label dan tombol hapus adalah sibling. Klik (×) juga menghentikan propagasi supaya tidak ikut memicu onClick chip.",
      "Ikon (×) selalu aria-hidden — makna disampaikan removeLabel, mengikuti pola IconButton.",
    ],
  },
];
