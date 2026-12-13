import { FiCheck, FiChevronDown, FiGithub, FiMoon, FiSun } from "react-icons/fi";
import {
  Menu,
  primaryColor,
  themeNames,
  useLocale,
  useTheme,
  type Locale,
  type ThemeName,
} from "@nemo-ui/ui";
import { Link, useRoute } from "../router";
import { useSiteText } from "../i18n/siteText";
import { NPM_URL, REPO_URL, UI_VERSION } from "../siteMeta";

function themeLabel(name: ThemeName): string {
  // Label tampilan: nama palet dengan huruf awal kapital.
  return name.charAt(0).toUpperCase() + name.slice(1);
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
          <div className="site-palette">
            <Menu
              placement="bottom"
              offset={6}
              ariaLabel={t.nav.themePalette}
              className="site-palette__menu"
              trigger={
                <button
                  type="button"
                  className="site-palette__trigger"
                  aria-label={t.nav.themePalette}
                  title={t.nav.themePalette}
                >
                  <span
                    className="site-palette__dot"
                    style={{ background: primaryColor(themeName) }}
                    aria-hidden="true"
                  />
                  <span className="site-palette__value">{themeLabel(themeName)}</span>
                  <FiChevronDown size={14} aria-hidden="true" />
                </button>
              }
            >
              {themeNames.map((name) => (
                <Menu.Item
                  key={name}
                  label={
                    <span className="site-palette__option">
                      <span
                        className="site-palette__dot"
                        style={{ background: primaryColor(name) }}
                        aria-hidden="true"
                      />
                      {themeLabel(name)}
                    </span>
                  }
                  icon={name === themeName ? <FiCheck size={16} aria-hidden="true" /> : undefined}
                  onSelect={() => onThemeChange(name)}
                />
              ))}
            </Menu>
          </div>
          <a
            className="site-icon-button"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.githubRepo}
            title="GitHub — garfieldvans/nemo-ui"
          >
            <FiGithub size={16} aria-hidden="true" />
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
          <button
            type="button"
            className="site-icon-button"
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            aria-label={mode === "dark" ? t.nav.enableLight : t.nav.enableDark}
            title={mode === "dark" ? t.nav.lightMode : t.nav.darkMode}
          >
            {mode === "dark" ? (
              <FiSun size={16} aria-hidden="true" />
            ) : (
              <FiMoon size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
