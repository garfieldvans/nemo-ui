import { useLocale, type Locale } from "@nemo-ui/ui";

/**
 * Kamus teks konten dokumentasi (chrome + halaman statis).
 * String internal komponen tetap memakai kamus paket (`useLocale().t`);
 * kamus ini hanya untuk teks milik situs docs itu sendiri.
 */
const enUS = {
  skipToContent: "Skip to content",
  nav: {
    mainLabel: "Main navigation",
    overview: "Overview",
    documentation: "Documentation",
    githubRepo: "Nemo UI GitHub repository",
    npmPackage: (version: string) => `npm package @nemo-ui/ui v${version}`,
    viewOnNpm: (version: string) => `View v${version} on npm`,
    localeGroup: "Component interface language",
    themePalette: "Color palette",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    enableLight: "Switch to light mode",
    enableDark: "Switch to dark mode",
  },
  footer: {
    tagline: "Highly accessible React components, token-themed.",
    version: (version: string) => `v${version} · MIT License · Open source`,
    documentation: "Documentation",
    project: "Project",
    introduction: "Introduction",
    gettingStarted: "Getting started",
    components: "Components",
    playground: "Playground",
    mitLicense: "MIT License",
    bottom: (year: number) =>
      `© ${year} Nemo UI — token-themed React components, from buttons to data tables.`,
  },
  sidebar: {
    navLabel: "Documentation navigation",
    title: "Navigation",
    closeNav: "Close navigation",
    start: "Start",
    components: "Components",
    results: (count: number) => `${count} results`,
    noMatches: (query: string) => `No components match “${query}”.`,
    introduction: "Introduction",
    gettingStarted: "Getting started",
    theming: "Theming & color",
    allComponents: "All components",
  },
  search: {
    placeholder: "Search components…",
    label: "Search components",
    clear: "Clear search",
  },
  docsLayout: {
    navigation: "Navigation",
    closeNav: "Close navigation",
  },
  toc: {
    label: "On this page",
    title: "On this page",
  },
  code: {
    copy: "Copy",
    copied: "Copied",
    copyCode: "Copy code",
    codeCopied: "Code copied",
    propsSuffix: "props",
    prop: "Prop",
    type: "Type",
    default: "Default",
    description: "Description",
  },
  example: {
    preview: "Preview",
    code: "Code",
  },
  breadcrumb: {
    documentation: "Documentation",
    components: "Components",
  },
  pager: {
    label: "Component navigation",
    previous: "Previous",
    next: "Next",
  },
  componentPage: {
    examples: "Examples",
    apiReference: "API Reference",
    apiIntro:
      "All props are optional unless marked. Native HTML attributes on the underlying element are forwarded as well.",
  },
  titles: {
    home: "Nemo UI — Documentation",
    playground: "Playground — Nemo UI",
    docs: "Documentation — Nemo UI",
    gettingStarted: "Getting started — Nemo UI",
    theming: "Theming & color — Nemo UI",
    allComponents: "All components — Nemo UI",
    notFound: "Not found",
  },
  notFound: {
    heading: "Page not found",
    lead: "The address you opened is not part of this documentation. Try the home page or the component list.",
    backHome: "Back to home",
    seeComponents: "Browse components",
  },
  home: {
    heroEyebrow: "React component library",
    heroTitle: "Ready-to-use components for polished interfaces.",
    heroLeadA: "Nemo UI brings together",
    heroLeadB:
      "accessible, consistent React components that are easy to re-theme — from buttons to data tables. Copy an example, paste it into your project, done.",
    getStarted: "Get started",
    exploreComponents: "Explore components",
    openPlayground: "Open playground",
    metaComponents: (count: number) => `${count} components`,
    metaTypeScript: "TypeScript",
    metaLightDark: "Light & dark mode",
    metaPalettes: "2 color palettes",
    metaNpm: (version: string) => `v${version} on npm`,
    metaLicense: "MIT License",
    quickStartTitle: "Start in one minute",
    quickStartLead:
      "Install the package, wrap your app with the provider, then use components like any other React component.",
    fullGuide: "Full guide →",
    installStep: "1. Install",
    usageStep: "2. Use",
    whyTitle: "Why Nemo UI",
    whyLead:
      "Built for teams that want a consistent look without rewriting the accessibility and theming layers.",
    allComponentsTitle: "All components",
    allComponentsLead: (count: number) =>
      `${count} components with complete API documentation and examples you can copy right away.`,
    seeFullList: "See the full list →",
    ctaTitle: "Try everything at once",
    ctaLead: "The playground renders every component live — switch the mode from the header.",
    previewTitle: "Live preview",
    emailLabel: "Work email",
    emailPlaceholder: "name@company.com",
    emailHelper: "We will never send you spam.",
    notifyLabel: "Email notifications",
    notifyOn: "On — you will receive the latest updates.",
    notifyOff: "Off — no emails will be sent.",
    saveChanges: "Save changes",
    savedTitle: "Saved!",
    savedMessage: "Your changes were just saved via useToast().",
    cancel: "Cancel",
    activeBadge: "Active",
    previewCaption:
      "The components above are rendered live in the browser — not an image. Try typing, toggling the switch, or clicking the button.",
    features: [
      {
        title: "Accessible by default",
        description:
          "ARIA roles, focus traps, keyboard navigation, and color contrast are already handled by the components.",
      },
      {
        title: "Token-based theming",
        description:
          "Every color, spacing, and radius flows from CSS variable tokens — swap palettes without touching components.",
      },
      {
        title: "TypeScript first",
        description:
          "Strictly typed props, so misuse of a variant or color is caught at compile time.",
      },
      {
        title: "Lightweight & no global styles",
        description:
          "Per-component CSS modules, no CSS-in-JS runtime, safe to use alongside Tailwind.",
      },
    ],
  },
  docsOverview: {
    current: "Introduction",
    title: "Documentation",
    summary:
      "Nemo UI is a collection of React components that use design tokens for color, spacing, radius, and shadows. Every component supports light and dark mode with no extra configuration.",
    whatsInside: "What's inside",
    insideLeadA: "There are",
    insideLeadB: "components grouped into",
    insideLeadC:
      "categories. Each component page contains runnable examples, code snippets, and a complete API table with default values.",
    componentsCount: (count: number) => `${count} components`,
    themeTitle: "Our theme",
    themeText:
      "We use three palettes: Monochrome, black, white, and grey; Duotone, a single yellow accent on warm neutrals; and Glass, Apple Liquid Glass in neutral greys. Status colors stay separate — error is red, warning is yellow, and success is green. The preview below uses the live components, so it follows light and dark mode from the header. Use the palette picker in the header to switch the whole site.",
    themePreviewTitle: "Theme preview",
    themePreviewButton: "Primary button",
    themePreviewSecondary: "Secondary",
    themePreviewOn: "On",
    themePreviewOff: "Off",
    themeSwatchesLabel: "Monochrome palette",
    themeReadMore: "Read the theming page",
    glassTitle: "Glass",
    glassText:
      'We also have a Glass palette: Apple Liquid Glass. It is clear glass with a very thin white tint, a bright edge highlight, and light blur, so the content behind it shows through and its colors look richer. It uses neutral greys, not a color tint. The browser cannot bend the light behind the glass like the real thing, so this is the closest web version. Use the palette picker in the header to see it on the whole site, or use toThemeOverride("glass") in your app.',
    glassPreviewTitle: "Glass preview",
    glassCardTitle: "Glass card",
    glassCardText:
      "This card is clear glass over sharp content. You can see the content through it, and the edge catches the light.",
    glassControlPlaceholder: "Search",
    glassControlChip: "Glass chip",
    nextSteps: "Next steps",
    gettingStartedTitle: "Getting started",
    gettingStartedText: "Install the package and mount ThemeProvider in your app.",
    themingTitle: "Theming & color",
    themingText: "How tokens, palettes, and brand color overrides work.",
    componentsIndexTitle: "Component list",
    componentsIndexText: "Browse every component by category.",
  },
  gettingStarted: {
    current: "Getting started",
    title: "Getting started",
    summary:
      "Three steps to use Nemo UI: install the package, load the stylesheet, then wrap your app with ThemeProvider.",
    step1Title: "1. Install",
    step1TextA: "The package is published as",
    step1TextB:
      "and requires React 19 (peer dependency) — Node.js 22 or newer for the build tooling.",
    step2Title: "2. Load stylesheet & provider",
    step2Text:
      "The stylesheet contains the CSS tokens and component styles. ThemeProvider manages light/dark mode and injects theme tokens into the wrapper.",
    step3Title: "3. Use components",
    step3Text:
      "Import components from the package root. All props are typed, so your editor will show the available variants and colors.",
    modeTitle: "Switching mode",
    modeTextA: "Call",
    modeTextB: "inside the provider to read and switch the mode:",
    nextTitle: "Next",
    nextTextA: "Learn how tokens work on the",
    themingLink: "theming page",
    nextTextB: "or jump straight into the",
    firstComponentLink: "first component's documentation",
  },
  theming: {
    current: "Theming & color",
    title: "Theming & color",
    summaryA: "Every component reads color, spacing, and radius from CSS variables prefixed with",
    summaryB: ". Change the variables and the whole UI follows.",
    tokensTitle: "Tokens in CSS",
    tokensText:
      "Use the same tokens in your own components so everything stays consistent when the mode or palette changes. Neutral values 300–900 are automatically inverted in dark mode.",
    palettesTitle: "Built-in palettes",
    palettesText:
      "Two palettes are available: Monochrome and Glass. Monochrome uses black, white, and grey for the brand colors. Glass is Apple Liquid Glass in neutral greys: clear glass, thin tint, bright edge highlight, and light blur. Status colors stay separate. Error is red, warning is yellow, and success is green. The light/dark mode and palette are stored in localStorage.",
    palettes: [
      "Monochrome — black, white, and grey.",
      "Duotone — two tones only: one yellow accent, warm light neutrals, dark graphite.",
      "Glass — Apple Liquid Glass: clear glass with a bright edge.",
    ],
    overrideTitle: "Per-app override",
    overrideTextA: "For your own brand color, pass a",
    overrideTextB:
      "object to the provider. It is deeply merged into the default tokens, so you only set the parts you want to change.",
    darkModeTitle: "Dark mode",
    darkModeTextA: "The",
    darkModeTextB: "prop only sets the initial value; afterwards use",
    darkModeTextC: "from",
    darkModeTextD: ". The provider writes",
    darkModeTextE: "on the wrapper so CSS selectors can adapt.",
  },
  componentsIndex: {
    current: "All components",
    title: "All components",
    summary: (count: number) =>
      `${count} components, grouped by purpose. Click one to see examples and its API table.`,
    matches: (count: number, query: string) => `${count} components match “${query}”.`,
    noMatches: (query: string) => `No components match “${query}”.`,
  },
  playground: {
    summary:
      "Every Nemo UI component is rendered live on this page. Switch the mode from the header to see how they react, then copy code from the Code tab on each example. Use the sidebar search or component list to jump to a specific component.",
    readApi: "Read the API →",
  },
};

export type SiteText = typeof enUS;

const idID: SiteText = {
  skipToContent: "Lompat ke konten",
  nav: {
    mainLabel: "Navigasi utama",
    overview: "Ikhtisar",
    documentation: "Dokumentasi",
    githubRepo: "Repository GitHub Nemo UI",
    npmPackage: (version) => `Paket npm @nemo-ui/ui v${version}`,
    viewOnNpm: (version) => `Lihat v${version} di npm`,
    localeGroup: "Bahasa antarmuka komponen",
    themePalette: "Palet warna",
    lightMode: "Mode terang",
    darkMode: "Mode gelap",
    enableLight: "Aktifkan mode terang",
    enableDark: "Aktifkan mode gelap",
  },
  footer: {
    tagline: "Komponen React beraksesibilitas tinggi, bertema token.",
    version: (version) => `v${version} · Lisensi MIT · Open source`,
    documentation: "Dokumentasi",
    project: "Proyek",
    introduction: "Pengenalan",
    gettingStarted: "Memulai",
    components: "Komponen",
    playground: "Playground",
    mitLicense: "Lisensi MIT",
    bottom: (year) =>
      `© ${year} Nemo UI — komponen React bertema token, dari tombol sampai tabel data.`,
  },
  sidebar: {
    navLabel: "Navigasi dokumentasi",
    title: "Navigasi",
    closeNav: "Tutup navigasi",
    start: "Mulai",
    components: "Komponen",
    results: (count) => `${count} hasil`,
    noMatches: (query) => `Tidak ada komponen yang cocok dengan “${query}”.`,
    introduction: "Pengenalan",
    gettingStarted: "Memulai",
    theming: "Tema & warna",
    allComponents: "Semua komponen",
  },
  search: {
    placeholder: "Cari komponen…",
    label: "Cari komponen",
    clear: "Hapus pencarian",
  },
  docsLayout: {
    navigation: "Navigasi",
    closeNav: "Tutup navigasi",
  },
  toc: {
    label: "Di halaman ini",
    title: "Di halaman ini",
  },
  code: {
    copy: "Salin",
    copied: "Tersalin",
    copyCode: "Salin kode",
    codeCopied: "Kode disalin",
    propsSuffix: "props",
    prop: "Prop",
    type: "Tipe",
    default: "Default",
    description: "Keterangan",
  },
  example: {
    preview: "Pratinjau",
    code: "Kode",
  },
  breadcrumb: {
    documentation: "Dokumentasi",
    components: "Komponen",
  },
  pager: {
    label: "Navigasi komponen",
    previous: "Sebelumnya",
    next: "Berikutnya",
  },
  componentPage: {
    examples: "Contoh",
    apiReference: "API Reference",
    apiIntro:
      "Semua props bersifat opsional kecuali ditandai. Atribut HTML native pada elemen dasar ikut diteruskan.",
  },
  titles: {
    home: "Nemo UI — Dokumentasi",
    playground: "Playground — Nemo UI",
    docs: "Dokumentasi — Nemo UI",
    gettingStarted: "Memulai — Nemo UI",
    theming: "Tema & warna — Nemo UI",
    allComponents: "Semua komponen — Nemo UI",
    notFound: "Tidak ditemukan",
  },
  notFound: {
    heading: "Halaman tidak ditemukan",
    lead: "Alamat yang kamu buka tidak ada di dokumentasi ini. Coba mulai dari halaman utama atau daftar komponen.",
    backHome: "Kembali ke beranda",
    seeComponents: "Lihat komponen",
  },
  home: {
    heroEyebrow: "React component library",
    heroTitle: "Komponen siap pakai untuk antarmuka yang rapi.",
    heroLeadA: "Nemo UI mengumpulkan",
    heroLeadB:
      "komponen React yang aksesibel, konsisten, dan mudah diubah temanya — dari tombol sampai tabel data. Salin contohnya, tempel ke project, selesai.",
    getStarted: "Mulai sekarang",
    exploreComponents: "Jelajahi komponen",
    openPlayground: "Buka playground",
    metaComponents: (count) => `${count} komponen`,
    metaTypeScript: "TypeScript",
    metaLightDark: "Mode terang & gelap",
    metaPalettes: "2 palet warna",
    metaNpm: (version) => `v${version} di npm`,
    metaLicense: "Lisensi MIT",
    quickStartTitle: "Mulai dalam satu menit",
    quickStartLead:
      "Install paket, bungkus aplikasi dengan provider, lalu pakai komponen seperti komponen React biasa.",
    fullGuide: "Panduan lengkap →",
    installStep: "1. Install",
    usageStep: "2. Pakai",
    whyTitle: "Kenapa Nemo UI",
    whyLead:
      "Dibuat untuk tim yang ingin tampilan konsisten tanpa menulis ulang lapisan aksesibilitas dan tema.",
    allComponentsTitle: "Semua komponen",
    allComponentsLead: (count) =>
      `${count} komponen dengan dokumentasi API lengkap dan contoh yang bisa langsung disalin.`,
    seeFullList: "Lihat daftar lengkap →",
    ctaTitle: "Coba semuanya sekaligus",
    ctaLead: "Playground menampilkan setiap komponen dalam keadaan hidup — ganti mode dari header.",
    previewTitle: "Pratinjau langsung",
    emailLabel: "Email kerja",
    emailPlaceholder: "nama@perusahaan.com",
    emailHelper: "Kami tidak akan mengirim spam.",
    notifyLabel: "Notifikasi email",
    notifyOn: "Aktif — kamu akan menerima kabar terbaru.",
    notifyOff: "Nonaktif — tidak ada email yang dikirim.",
    saveChanges: "Simpan perubahan",
    savedTitle: "Tersimpan!",
    savedMessage: "Perubahanmu barusan disimpan lewat useToast().",
    cancel: "Batal",
    activeBadge: "Aktif",
    previewCaption:
      "Komponen di atas dirender langsung di browser — bukan gambar. Coba ketik, geser switch-nya, atau klik tombolnya.",
    features: [
      {
        title: "Aksesibel secara default",
        description:
          "Peran ARIA, focus trap, navigasi keyboard, dan kontras warna sudah ditangani komponennya.",
      },
      {
        title: "Berbasis token tema",
        description:
          "Semua warna, jarak, dan radius mengalir dari token CSS var — ganti palet tanpa menyentuh komponen.",
      },
      {
        title: "TypeScript first",
        description:
          "Setiap prop bertipe ketat, sehingga salah pakai varian atau warna langsung ketahuan saat compile.",
      },
      {
        title: "Ringan & tanpa gaya global",
        description:
          "CSS module per komponen, tanpa runtime CSS-in-JS, dan aman dipakai berdampingan dengan Tailwind.",
      },
    ],
  },
  docsOverview: {
    current: "Pengenalan",
    title: "Dokumentasi",
    summary:
      "Nemo UI adalah kumpulan komponen React yang memakai token desain untuk warna, jarak, radius, dan bayangan. Semua komponen mendukung mode terang dan gelap tanpa konfigurasi tambahan.",
    whatsInside: "Yang ada di dalamnya",
    insideLeadA: "Ada",
    insideLeadB: "komponen yang dikelompokkan ke dalam",
    insideLeadC:
      "kategori. Setiap halaman komponen berisi contoh yang bisa dijalankan, cuplikan kode, dan tabel API lengkap dengan nilai default.",
    componentsCount: (count) => `${count} komponen`,
    themeTitle: "Tema kami",
    themeText:
      "Kami memakai tiga palet: Monochrome, hitam, putih, dan abu; Duotone, satu aksen kuning di atas netral hangat; dan Glass, Liquid Glass ala Apple dalam abu netral. Warna status tetap terpisah — error merah, warning kuning, dan success hijau. Pratinjau di bawah memakai komponen yang hidup, jadi ikut mode terang dan gelap dari header. Gunakan pemilih palet di header untuk mengganti seluruh situs.",
    themePreviewTitle: "Pratinjau tema",
    themePreviewButton: "Tombol utama",
    themePreviewSecondary: "Sekunder",
    themePreviewOn: "Aktif",
    themePreviewOff: "Nonaktif",
    themeSwatchesLabel: "Palet Monochrome",
    themeReadMore: "Baca halaman tema",
    glassTitle: "Glass",
    glassText:
      'Kami juga punya palet Glass: Liquid Glass ala Apple. Kacanya bening dengan tint putih sangat tipis, tepi terang yang menyala, dan blur ringan, jadi isi di belakangnya terlihat dan warnanya lebih kaya. Pakai abu netral, bukan tint warna. Browser tidak bisa membengkokkan cahaya seperti kaca aslinya, jadi ini versi web terdekatnya. Gunakan pemilih palet di header untuk melihatnya di seluruh situs, atau pakai toThemeOverride("glass") di aplikasimu.',
    glassPreviewTitle: "Pratinjau Glass",
    glassCardTitle: "Kartu Glass",
    glassCardText:
      "Kartu ini kaca bening di atas konten tajam. Isinya terlihat tembus kartu, dan tepinya menangkap cahaya.",
    glassControlPlaceholder: "Cari",
    glassControlChip: "Chip kaca",
    nextSteps: "Langkah berikutnya",
    gettingStartedTitle: "Memulai",
    gettingStartedText: "Install paket dan pasang ThemeProvider di aplikasi kamu.",
    themingTitle: "Tema & warna",
    themingText: "Cara kerja token, palet, dan override warna perusahaan.",
    componentsIndexTitle: "Daftar komponen",
    componentsIndexText: "Jelajahi seluruh komponen berdasarkan kategori.",
  },
  gettingStarted: {
    current: "Memulai",
    title: "Memulai",
    summary:
      "Tiga langkah untuk memakai Nemo UI: install paket, muat stylesheet, lalu bungkus aplikasi dengan ThemeProvider.",
    step1Title: "1. Install",
    step1TextA: "Paket dipublikasikan sebagai",
    step1TextB:
      "dan membutuhkan React 19 (peer dependency) — Node.js 22 atau lebih baru untuk build tooling.",
    step2Title: "2. Muat stylesheet & provider",
    step2Text:
      "Stylesheet berisi token CSS dan gaya komponen. ThemeProvider mengatur mode terang/gelap serta menyuntikkan token tema ke dalam wrapper.",
    step3Title: "3. Pakai komponen",
    step3Text:
      "Import komponen dari root paket. Semua props bertipe, jadi editor akan menampilkan pilihan varian dan warna yang tersedia.",
    modeTitle: "Mengganti mode",
    modeTextA: "Panggil",
    modeTextB: "di dalam provider untuk membaca dan mengganti mode:",
    nextTitle: "Selanjutnya",
    nextTextA: "Pelajari cara kerja token di",
    themingLink: "halaman tema",
    nextTextB: "atau langsung buka",
    firstComponentLink: "dokumentasi komponen pertama",
  },
  theming: {
    current: "Tema & warna",
    title: "Tema & warna",
    summaryA: "Semua komponen membaca warna, jarak, dan radius dari CSS variable berawalan",
    summaryB: ". Ganti variabelnya, seluruh UI ikut berubah.",
    tokensTitle: "Token di CSS",
    tokensText:
      "Gunakan token yang sama di komponen buatanmu supaya tetap konsisten saat mode atau palet berganti. Nilai neutral 300–900 otomatis dibalik pada mode gelap.",
    palettesTitle: "Palet bawaan",
    palettesText:
      "Dua palet tersedia: Monochrome dan Glass. Monochrome memakai hitam, putih, dan abu untuk warna brand. Glass adalah Liquid Glass ala Apple dalam abu netral: kaca bening, tint tipis, tepi terang menyala, dan blur ringan. Warna status tetap terpisah. Error merah, warning kuning, dan success hijau. Mode terang/gelap dan palet disimpan di localStorage.",
    palettes: [
      "Monochrome — hitam, putih, dan abu.",
      "Duotone — hanya dua nada: satu aksen kuning, netral hangat di mode terang, grafit gelap di mode gelap.",
      "Glass — Liquid Glass ala Apple: kaca bening dengan tepi terang.",
    ],
    overrideTitle: "Override per aplikasi",
    overrideTextA: "Untuk warna brand sendiri, kirim objek",
    overrideTextB:
      "ke provider. Objek ini digabung dalam ke token default, jadi cukup isi bagian yang ingin diubah.",
    darkModeTitle: "Mode gelap",
    darkModeTextA: "Prop",
    darkModeTextB: "hanya menentukan nilai awal; setelah itu gunakan",
    darkModeTextC: "dari",
    darkModeTextD: ". Provider menulis",
    darkModeTextE: "pada wrapper sehingga selector CSS bisa menyesuaikan diri.",
  },
  componentsIndex: {
    current: "Semua komponen",
    title: "Semua komponen",
    summary: (count) =>
      `${count} komponen, dikelompokkan berdasarkan fungsinya. Klik salah satu untuk melihat contoh dan tabel API.`,
    matches: (count, query) => `${count} komponen cocok dengan “${query}”.`,
    noMatches: (query) => `Tidak ada komponen yang cocok dengan “${query}”.`,
  },
  playground: {
    summary:
      "Setiap komponen Nemo UI dirender langsung di halaman ini. Ganti mode dari header untuk melihat reaksinya, lalu salin kode dari tab Kode pada tiap contoh. Pakai pencarian atau daftar komponen di sidebar untuk melompat ke komponen tertentu.",
    readApi: "Baca API →",
  },
};

export const siteTexts: Record<Locale, SiteText> = {
  "en-US": enUS,
  "id-ID": idID,
};

/** Teks situs docs untuk locale aktif (mengikuti LocaleProvider paket). */
export function useSiteText(): SiteText {
  const { locale } = useLocale();
  return siteTexts[locale];
}
