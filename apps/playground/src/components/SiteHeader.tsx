import {
  primaryColor,
  Select,
  themeNames,
  useLocale,
  useTheme,
  type Locale,
  type ThemeName,
} from "@nemo-ui/ui";
import { Link, useRoute } from "../router";
import { useSiteText } from "../i18n/siteText";
import { NPM_URL, REPO_URL, UI_VERSION } from "../siteMeta";
import { themeLabels } from "../themeLabels";

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export function SiteHeader({
  themeName,
  onThemeChange,
}: {
  themeName: ThemeName;
  onThemeChange: (name: ThemeName) => void;
}) {
  const path = useRoute();
  const { mode, setMode } = useTheme();
  const { locale, setLocale } = useLocale();
  const t = useSiteText();
  const isDocs = path === "/docs" || path.startsWith("/docs/") || path === "/playground";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-brand">
          <span className="site-brand__mark" aria-hidden="true">
            N
          </span>
          Nemo UI
          <a
            className="site-brand__badge"
            href={NPM_URL}
            target="_blank"
            rel="noreferrer"
            title={t.nav.viewOnNpm(UI_VERSION)}
          >
            v{UI_VERSION}
          </a>
        </Link>

        <nav className="site-nav" aria-label={t.nav.mainLabel}>
          <Link to="/" className="site-nav__link" aria-current={path === "/" ? "page" : undefined}>
            {t.nav.overview}
          </Link>
          <Link to="/docs" className="site-nav__link" aria-current={isDocs ? "page" : undefined}>
            {t.nav.documentation}
          </Link>
        </nav>

        <div className="site-header__actions">
          <a
            className="site-icon-button"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.githubRepo}
            title="GitHub — garfieldvans/nemo-ui"
          >
            <GitHubIcon />
          </a>
          <a
            className="site-icon-button site-icon-button--npm site-header__npm"
            href={NPM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.npmPackage(UI_VERSION)}
            title={`npm — @nemo-ui/ui v${UI_VERSION}`}
          >
            npm
          </a>
          <div className="site-locale" role="group" aria-label={t.nav.localeGroup}>
            {(["en-US", "id-ID"] as Locale[]).map((value) => (
              <button
                key={value}
                type="button"
                className="site-locale__option"
                aria-pressed={locale === value}
                onClick={() => setLocale(value)}
              >
                {value === "en-US" ? "EN" : "ID"}
              </button>
            ))}
          </div>
          <div className="site-palette">
            <span
              className="site-palette__dot"
              style={{ background: primaryColor(themeName) }}
              aria-hidden="true"
            />
            <Select
              className="site-palette__select"
              label={t.nav.themePalette}
              options={themeNames.map((name) => ({
                value: name,
                label: themeLabels[name],
              }))}
              value={themeName}
              onChange={(value) => onThemeChange(value as ThemeName)}
              size="sm"
              variant="outlined"
              clearable={false}
              placeholder={t.nav.themePalette}
            />
          </div>

          <button
            type="button"
            className="site-icon-button"
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            aria-label={mode === "dark" ? t.nav.enableLight : t.nav.enableDark}
            title={mode === "dark" ? t.nav.lightMode : t.nav.darkMode}
          >
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
