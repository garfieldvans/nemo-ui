import { useState } from "react";
import { Badge, Button, Input, Switch, useToast } from "@nemo-ui/ui";
import { CodeBlock } from "../components/CodeBlock";
import { componentDocs } from "../docs";
import { Link } from "../router";
import { UI_VERSION } from "../siteMeta";

const installSnippet = `pnpm add @nemo-ui/ui`;

const usageSnippet = `import { ThemeProvider, Button } from "@nemo-ui/ui";
import "@nemo-ui/ui/index.css";

export default function App() {
  return (
    <ThemeProvider>
      <Button>Halo Nemo</Button>
    </ThemeProvider>
  );
}`;

function AccessibilityIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="4.6" r="2.1" />
      <path d="M3.5 9.2c2.8.7 5.6 1 8.5 1s5.7-.3 8.5-1M12 10.2v4.3m0 0-3.2 6M12 14.5l3.2 6" />
    </svg>
  );
}

function PaletteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.2s5.8 6.3 5.8 10.6a5.8 5.8 0 1 1-11.6 0C6.2 9.5 12 3.2 12 3.2Z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" />
    </svg>
  );
}

function FeatherIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <path d="M16 8 2 22" />
      <path d="M17.5 15H9" />
    </svg>
  );
}

const features = [
  {
    title: "Aksesibel secara default",
    description:
      "Peran ARIA, focus trap, navigasi keyboard, dan kontras warna sudah ditangani komponennya.",
    icon: <AccessibilityIcon />,
  },
  {
    title: "Berbasis token tema",
    description:
      "Semua warna, jarak, dan radius mengalir dari token CSS var — ganti palet tanpa menyentuh komponen.",
    icon: <PaletteIcon />,
  },
  {
    title: "TypeScript first",
    description:
      "Setiap prop bertipe ketat, sehingga salah pakai varian atau warna langsung ketahuan saat compile.",
    icon: <CodeIcon />,
  },
  {
    title: "Ringan & tanpa gaya global",
    description:
      "CSS module per komponen, tanpa runtime CSS-in-JS, dan aman dipakai berdampingan dengan Tailwind.",
    icon: <FeatherIcon />,
  },
];

function HeroPreview() {
  const toast = useToast();
  const [notify, setNotify] = useState(true);

  return (
    <div className="site-preview">
      <div className="site-preview__bar" aria-hidden="true">
        <span className="site-preview__dot" />
        <span className="site-preview__dot site-preview__dot--yellow" />
        <span className="site-preview__dot site-preview__dot--green" />
        <span className="site-preview__title">Pratinjau langsung</span>
      </div>
      <div className="site-preview__body">
        <Input
          label="Email kerja"
          type="email"
          placeholder="nama@perusahaan.com"
          helperText="Kami tidak akan mengirim spam."
          fullWidth
        />
        <Switch
          label="Notifikasi email"
          checked={notify}
          onChange={(event) => setNotify(event.target.checked)}
          helperText={
            notify
              ? "Aktif — kamu akan menerima kabar terbaru."
              : "Nonaktif — tidak ada email yang dikirim."
          }
        />
        <div className="site-preview__row">
          <Button
            onClick={() =>
              toast.success("Tersimpan!", {
                message: "Perubahanmu barusan disimpan lewat useToast().",
              })
            }
          >
            Simpan perubahan
          </Button>
          <Button variant="outlined">Batal</Button>
          <Badge color="success">Aktif</Badge>
        </div>
      </div>
      <p className="site-preview__caption">
        Komponen di atas dirender langsung di browser — bukan gambar. Coba ketik, geser switch-nya,
        atau klik tombolnya.
      </p>
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="site-hero">
        <div className="site-hero__inner site-hero__grid">
          <div>
            <span className="site-eyebrow">React component library</span>
            <h1>Komponen siap pakai untuk antarmuka yang rapi.</h1>
            <p className="site-lead">
              Nemo UI mengumpulkan {componentDocs.length} komponen React yang aksesibel, konsisten,
              dan mudah diubah temanya — dari tombol sampai tabel data. Salin contohnya, tempel ke
              project, selesai.
            </p>
            <div className="site-cta-row site-hero__actions">
              <Link to="/docs/getting-started" className="site-button site-button--lg">
                Mulai sekarang
              </Link>
              <Link
                to="/docs/components"
                className="site-button site-button--outlined site-button--lg"
              >
                Jelajahi komponen
              </Link>
              <Link to="/playground" className="site-button site-button--text site-button--lg">
                Buka playground
              </Link>
            </div>
            <div className="site-hero__meta">
              <span>{componentDocs.length} komponen</span>
              <span>TypeScript</span>
              <span>Mode terang &amp; gelap</span>
              <span>9 palet warna</span>
              <span>v{UI_VERSION} di npm</span>
              <span>Lisensi MIT</span>
            </div>
          </div>
          <HeroPreview />
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section__head">
            <div>
              <h2>Mulai dalam satu menit</h2>
              <p>
                Install paket, bungkus aplikasi dengan provider, lalu pakai komponen seperti
                komponen React biasa.
              </p>
            </div>
            <Link to="/docs/getting-started" className="site-link">
              Panduan lengkap →
            </Link>
          </div>

          <div className="site-docs" style={{ padding: 0, display: "block" }}>
            <p className="site-doc-import__label">1. Install</p>
            <CodeBlock code={installSnippet} standalone />
            <p className="site-doc-import__label">2. Pakai</p>
            <CodeBlock code={usageSnippet} standalone />
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section__head">
            <div>
              <h2>Kenapa Nemo UI</h2>
              <p>
                Dibuat untuk tim yang ingin tampilan konsisten tanpa menulis ulang lapisan
                aksesibilitas dan tema.
              </p>
            </div>
          </div>
          <div className="site-features">
            {features.map((feature) => (
              <div key={feature.title} className="site-card site-feature">
                <div className="site-feature__icon" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section__head">
            <div>
              <h2>Semua komponen</h2>
              <p>
                {componentDocs.length} komponen dengan dokumentasi API lengkap dan contoh yang bisa
                langsung disalin.
              </p>
            </div>
            <Link to="/docs/components" className="site-link">
              Lihat daftar lengkap →
            </Link>
          </div>
          <div className="site-grid">
            {componentDocs.map((doc) => (
              <Link
                key={doc.slug}
                to={`/docs/components/${doc.slug}`}
                className="site-component-link"
              >
                <strong>{doc.name}</strong>
                <span>{doc.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section" style={{ borderBottom: "none" }}>
        <div className="site-container">
          <div className="site-cta-panel">
            <div>
              <h2>Coba semuanya sekaligus</h2>
              <p>
                Playground menampilkan setiap komponen dalam keadaan hidup — ganti palet dan mode
                dari header.
              </p>
            </div>
            <Link to="/playground" className="site-button site-button--lg">
              Buka playground
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
