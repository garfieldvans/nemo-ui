import {
  LocaleProvider,
  ScrollToTop,
  themeBackdrop,
  themeSurfaces,
  toThemeOverride,
  ToastProvider,
  ThemeProvider,
  useTheme,
  useLocale,
  type Locale,
  type ThemeName,
} from "@nemo-ui/ui";
import { useEffect, useState, type CSSProperties } from "react";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { getComponentDoc } from "./docs";
import { siteTexts, useSiteText } from "./i18n/siteText";
import { ComponentPage } from "./pages/ComponentPage";
import { ComponentsIndex, DocsOverview, GettingStarted, Theming } from "./pages/Docs";
import { Home } from "./pages/Home";
import { Playground } from "./pages/Playground";
import { Link, useRoute } from "./router";

const MODE_STORAGE_KEY = "nemo-playground-mode";
const LOCALE_STORAGE_KEY = "nemo-playground-locale";
const THEME_STORAGE_KEY = "nemo-playground-theme";

function loadStoredMode(): "light" | "dark" {
  try {
    const stored = localStorage.getItem(MODE_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // storage tidak tersedia — pakai default.
  }
  return "light";
}

function loadStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "id-ID" || stored === "en-US") return stored;
  } catch {
    // storage tidak tersedia — pakai default en-US.
  }
  return "en-US";
}

function loadStoredTheme(): ThemeName {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "monochrome" || stored === "glass") return stored;
  } catch {
    // storage tidak tersedia — pakai default.
  }
  return "monochrome";
}

function NotFound() {
  const t = useSiteText();
  return (
    <div className="site-container" style={{ padding: "96px 24px 128px" }}>
      <p className="site-eyebrow">404</p>
      <h1 style={{ fontSize: 40, letterSpacing: "-0.03em", margin: "12px 0" }}>
        {t.notFound.heading}
      </h1>
      <p className="site-lead" style={{ marginBottom: 28 }}>
        {t.notFound.lead}
      </p>
      <div className="site-cta-row">
        <Link to="/" className="site-button">
          {t.notFound.backHome}
        </Link>
        <Link to="/docs/components" className="site-button site-button--outlined">
          {t.notFound.seeComponents}
        </Link>
      </div>
    </div>
  );
}

function renderRoute(path: string) {
  if (path === "/") return <Home />;
  if (path === "/playground") return <Playground />;
  if (path === "/docs") return <DocsOverview />;
  if (path === "/docs/getting-started") return <GettingStarted />;
  if (path === "/docs/theming") return <Theming />;
  if (path === "/docs/components") return <ComponentsIndex />;

  if (path.startsWith("/docs/components/")) {
    const slug = path.slice("/docs/components/".length);
    const doc = getComponentDoc(slug);
    if (doc) return <ComponentPage doc={doc} />;
  }

  return <NotFound />;
}

function Site({
  themeName,
  onThemeChange,
}: {
  themeName: ThemeName;
  onThemeChange: (name: ThemeName) => void;
}) {
  const path = useRoute();
  const { mode } = useTheme();
  const { locale } = useLocale();
  const t = siteTexts[locale];

  // Sinkronkan color-scheme <html> supaya scrollbar & overscroll ikut mode,
  // dan tulis data-theme agar media query prefers-color-scheme di CSS tidak
  // menyalakan token gelap saat mode terang.
  useEffect(() => {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // abaikan bila storage tidak tersedia
    }
    document.documentElement.style.colorScheme = mode;
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  useEffect(() => {
    const slug = path.startsWith("/docs/components/") ? path.slice("/docs/components/".length) : "";
    const doc = slug ? getComponentDoc(slug) : undefined;
    const titles: Record<string, string> = {
      "/": t.titles.home,
      "/playground": t.titles.playground,
      "/docs": t.titles.docs,
      "/docs/getting-started": t.titles.gettingStarted,
      "/docs/theming": t.titles.theming,
      "/docs/components": t.titles.allComponents,
    };
    document.title = doc ? `${doc.name} — Nemo UI` : (titles[path] ?? t.titles.home);
  }, [path, locale]);

  return (
    <div className="site-shell">
      <a href="#main" className="site-skip">
        {t.skipToContent}
      </a>
      <SiteHeader themeName={themeName} onThemeChange={onThemeChange} />
      <main id="main" className="site-main">
        {renderRoute(path)}
      </main>
      <SiteFooter />
      <ScrollToTop threshold={600} />
    </div>
  );
}

function App() {
  const [locale, setLocale] = useState<Locale>(loadStoredLocale);
  const [themeName, setThemeName] = useState<ThemeName>(loadStoredTheme);
  const surfaces = themeSurfaces(themeName);
  const backdrop = themeBackdrop(themeName);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // abaikan bila storage tidak tersedia
    }
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeName);
    } catch {
      // abaikan bila storage tidak tersedia
    }
  }, [themeName]);

  return (
    <ThemeProvider
      className="nemo-page"
      mode={loadStoredMode()}
      theme={toThemeOverride(themeName)}
      surface={false}
      // Canvas mode-aware: inline style provider tidak bisa bercabang per
      // mode, jadi kedua var ini dibaca oleh rule di index.css.
      style={
        {
          "--nemo-canvas-light": surfaces.light,
          "--nemo-canvas-dark": surfaces.dark,
          "--nemo-backdrop-light": backdrop.light,
          "--nemo-backdrop-dark": backdrop.dark,
        } as CSSProperties
      }
    >
      <LocaleProvider value={locale} onLocaleChange={setLocale}>
        <ToastProvider>
          <Site themeName={themeName} onThemeChange={setThemeName} />
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
