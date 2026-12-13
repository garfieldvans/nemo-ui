import { FiMenu } from "react-icons/fi";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { ComponentSearch } from "../components/ComponentSearch";
import { PageToc, type TocItem } from "../components/PageToc";
import { SiteSidebar } from "../components/SiteSidebar";
import {
  componentDocs,
  componentGroups,
  GROUP_ORDER,
  searchComponents,
  getLocalizedComponentDocs,
} from "../docs";
import { Badge, Button, Chip, Input, palette, Switch, useLocale, useTheme } from "@nemo-ui/ui";
import { useSiteText } from "../i18n/siteText";
import { Link } from "../router";

export function DocsLayout({ children, toc }: { children: ReactNode; toc?: TocItem[] }) {
  const t = useSiteText();
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = () => setNavOpen(false);

  // Saat drawer terbuka: Escape menutup, scroll halaman dikunci.
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [navOpen]);

  return (
    <div className={`site-docs${toc ? " site-docs--toc" : ""}`}>
      <button
        type="button"
        className="site-docs__nav-toggle"
        aria-expanded={navOpen}
        aria-controls="site-sidebar"
        aria-label={t.docsLayout.navigation}
        title={t.docsLayout.navigation}
        onClick={() => setNavOpen(true)}
      >
        <FiMenu size={20} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`site-sidebar-backdrop${navOpen ? " is-open" : ""}`}
        aria-label={t.docsLayout.closeNav}
        tabIndex={navOpen ? 0 : -1}
        onClick={closeNav}
      />
      <SiteSidebar open={navOpen} onClose={closeNav} onNavigate={closeNav} />
      <div className="site-content">{children}</div>
      {toc ? <PageToc items={toc} /> : null}
    </div>
  );
}

function Breadcrumb({ current }: { current: string }) {
  const t = useSiteText();
  return (
    <nav className="site-breadcrumb" aria-label="Breadcrumb">
      <Link to="/docs">{t.breadcrumb.documentation}</Link>
      <span aria-hidden="true">/</span>
      <span>{current}</span>
    </nav>
  );
}

const installSnippet = `pnpm add @nemo-ui/ui
# atau
npm install @nemo-ui/ui`;

const providerSnippet = `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@nemo-ui/ui";
import "@nemo-ui/ui/index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider mode="light">
      <App />
    </ThemeProvider>
  </StrictMode>
);`;

const usageSnippet = `import { Button, Card, CardBody } from "@nemo-ui/ui";

export function Contoh() {
  return (
    <Card>
      <CardBody>
        <Button onClick={() => alert("Halo!")}>Klik saya</Button>
      </CardBody>
    </Card>
  );
}`;

export function ThemePreview() {
  const t = useSiteText();
  const { mode } = useTheme();
  const [on, setOn] = useState(true);
  const swatches = [
    { name: "ink", hex: palette.monochrome.palette.ink },
    { name: "slate", hex: palette.monochrome.palette.slate },
    { name: "steel", hex: palette.monochrome.palette.steel },
    { name: "mist", hex: palette.monochrome.palette.mist },
    { name: "paper", hex: palette.monochrome.palette.paper },
  ];

  return (
    <div className="site-theme-preview">
      <div className="site-theme-preview__bar">
        <span className="site-theme-preview__title">{t.docsOverview.themePreviewTitle}</span>
        <Badge color={mode === "dark" ? "secondary" : "primary"}>{mode}</Badge>
      </div>
      <div className="site-theme-preview__body">
        <div className="site-preview__row">
          <Button>{t.docsOverview.themePreviewButton}</Button>
          <Button color="secondary" variant="outlined">
            {t.docsOverview.themePreviewSecondary}
          </Button>
          <Badge color="success">Success</Badge>
          <Badge color="warning">Warning</Badge>
          <Badge color="error">Error</Badge>
        </div>
        <Switch
          label={on ? t.docsOverview.themePreviewOn : t.docsOverview.themePreviewOff}
          checked={on}
          onChange={(event) => setOn(event.target.checked)}
        />
        <div className="site-preview__row">
          <Chip color="primary">{t.docsOverview.themePreviewButton}</Chip>
          <Chip color="success" variant="outlined">
            Success
          </Chip>
        </div>
        <div className="site-theme-swatches" aria-label={t.docsOverview.themeSwatchesLabel}>
          {swatches.map((swatch) => (
            <span key={swatch.name} className="site-theme-swatch">
              <span
                className="site-theme-swatch__chip"
                style={{ background: swatch.hex }}
                aria-hidden="true"
              />
              <span className="site-theme-swatch__text">
                {swatch.name} <code>{swatch.hex}</code>
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Wallpaper demo tetap terang di dua mode. Token teks di dalam baris kontrol
// dipaksa gelap supaya isi komponen tetap terbaca di mode gelap.
const glassDemoVars = {
  "--nemo-neutral-900": "#101012",
  "--nemo-neutral-800": "#26262a",
  "--nemo-neutral-700": "#3f3f46",
  "--nemo-neutral-300": "rgb(255 255 255 / 0.55)",
  "--nemo-primary-text": "#0a5bd0",
  "--nemo-glass-surface": "color-mix(in srgb, #ffffff 26%, transparent)",
  "--nemo-glass-border": "color-mix(in srgb, #ffffff 70%, transparent)",
} as CSSProperties;

export function GlassPreview() {
  const t = useSiteText();
  const sw = palette.glass.palette;
  return (
    <div className="site-glass">
      <div className="site-glass__bar">
        <span>{t.docsOverview.glassPreviewTitle}</span>
      </div>
      <div className="site-glass__stage">
        <div className="site-glass__underlay" aria-hidden="true">
          <span className="site-glass__blob site-glass__blob--a" />
          <span className="site-glass__blob site-glass__blob--b" />
          <span className="site-glass__blob site-glass__blob--c" />
          <span className="site-glass__lines">
            <span />
            <span />
            <span />
          </span>
        </div>
        <div className="site-glass__card">
          <strong>{t.docsOverview.glassCardTitle}</strong>
          <p>{t.docsOverview.glassCardText}</p>
          <div className="site-glass__controls" style={glassDemoVars}>
            <Input
              size="sm"
              placeholder={t.docsOverview.glassControlPlaceholder}
              aria-label={t.docsOverview.glassControlPlaceholder}
            />
            <Button size="sm">{t.docsOverview.themePreviewButton}</Button>
            <Button size="sm" variant="outlined">
              {t.docsOverview.themePreviewSecondary}
            </Button>
            <Chip color="neutral" variant="filled">
              {t.docsOverview.glassControlChip}
            </Chip>
            <Badge color="success">Success</Badge>
          </div>
        </div>
        <div className="site-glass__swatches">
          {Object.entries(sw).map(([name, hex]) => (
            <span key={name} className="site-theme-swatch">
              <span
                className="site-theme-swatch__chip"
                style={{ background: hex as string }}
                aria-hidden="true"
              />
              <span className="site-theme-swatch__text">
                {name} <code>{hex as string}</code>
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DocsOverview() {
  const t = useSiteText();
  return (
    <DocsLayout>
      <Breadcrumb current={t.docsOverview.current} />
      <header className="site-doc-head">
        <h1>{t.docsOverview.title}</h1>
        <p className="site-doc-summary">{t.docsOverview.summary}</p>
      </header>

      <div className="site-prose">
        <section aria-label={t.docsOverview.themeTitle}>
          <h2 className="site-h2">{t.docsOverview.themeTitle}</h2>
          <p className="site-p">
            {t.docsOverview.themeText}{" "}
            <Link to="/docs/theming" className="site-link">
              {t.docsOverview.themeReadMore}
            </Link>
            .
          </p>
          <ThemePreview />
        </section>

        <section aria-label={t.docsOverview.glassTitle}>
          <h3 className="site-h3">{t.docsOverview.glassTitle}</h3>
          <p className="site-p">{t.docsOverview.glassText}</p>
          <GlassPreview />
        </section>

        <h2 className="site-h2">{t.docsOverview.whatsInside}</h2>
        <p className="site-p">
          {t.docsOverview.insideLeadA} {componentDocs.length} {t.docsOverview.insideLeadB}{" "}
          {componentGroups.length} {t.docsOverview.insideLeadC}
        </p>
        <ul>
          {componentGroups.map((group) => (
            <li key={group.group}>
              <Link
                to={`/docs/components#${group.group.toLowerCase().replace(/\s+/g, "-")}`}
                className="site-link"
              >
                {group.group}
              </Link>{" "}
              — {t.docsOverview.componentsCount(group.docs.length)}
            </li>
          ))}
        </ul>

        <h2 className="site-h2">{t.docsOverview.nextSteps}</h2>
      </div>

      <div className="site-grid" style={{ marginTop: 12 }}>
        <Link to="/docs/getting-started" className="site-component-link">
          <strong>{t.docsOverview.gettingStartedTitle}</strong>
          <span>{t.docsOverview.gettingStartedText}</span>
        </Link>
        <Link to="/docs/theming" className="site-component-link">
          <strong>{t.docsOverview.themingTitle}</strong>
          <span>{t.docsOverview.themingText}</span>
        </Link>
        <Link to="/docs/components" className="site-component-link">
          <strong>{t.docsOverview.componentsIndexTitle}</strong>
          <span>{t.docsOverview.componentsIndexText}</span>
        </Link>
      </div>
    </DocsLayout>
  );
}

export function GettingStarted() {
  const t = useSiteText();
  return (
    <DocsLayout>
      <Breadcrumb current={t.gettingStarted.current} />
      <header className="site-doc-head">
        <h1>{t.gettingStarted.title}</h1>
        <p className="site-doc-summary">{t.gettingStarted.summary}</p>
      </header>

      <div className="site-prose">
        <h2 className="site-h2">{t.gettingStarted.step1Title}</h2>
        <p className="site-p">
          {t.gettingStarted.step1TextA} <code className="site-inline-code">@nemo-ui/ui</code>{" "}
          {t.gettingStarted.step1TextB}
        </p>
      </div>
      <CodeBlock code={installSnippet} standalone />

      <div className="site-prose">
        <h2 className="site-h2">{t.gettingStarted.step2Title}</h2>
        <p className="site-p">{t.gettingStarted.step2Text}</p>
      </div>
      <CodeBlock code={providerSnippet} standalone />

      <div className="site-prose">
        <h2 className="site-h2">{t.gettingStarted.step3Title}</h2>
        <p className="site-p">{t.gettingStarted.step3Text}</p>
      </div>
      <CodeBlock code={usageSnippet} standalone />

      <div className="site-prose">
        <h2 className="site-h2">{t.gettingStarted.modeTitle}</h2>
        <p className="site-p">
          {t.gettingStarted.modeTextA} <code className="site-inline-code">useTheme()</code>{" "}
          {t.gettingStarted.modeTextB}
        </p>
      </div>
      <CodeBlock
        code={`import { useTheme } from "@nemo-ui/ui";

function ToggleMode() {
  const { mode, setMode } = useTheme();
  return (
    <button onClick={() => setMode(mode === "dark" ? "light" : "dark")}>
      Mode: {mode}
    </button>
  );
}`}
        standalone
      />

      <div className="site-prose">
        <h2 className="site-h2">{t.gettingStarted.nextTitle}</h2>
        <p className="site-p">
          {t.gettingStarted.nextTextA}{" "}
          <Link to="/docs/theming" className="site-link">
            {t.gettingStarted.themingLink}
          </Link>{" "}
          {t.gettingStarted.nextTextB}{" "}
          <Link to="/docs/components/button" className="site-link">
            {t.gettingStarted.firstComponentLink}
          </Link>
          .
        </p>
      </div>
    </DocsLayout>
  );
}

const tokenSnippet = `.kartu {
  background: var(--nemo-neutral-0);
  color: var(--nemo-neutral-900);
  border: 1px solid var(--nemo-neutral-200);
  border-radius: var(--nemo-radius-md, 8px);
  padding: var(--nemo-spacing-6, 24px);
}`;

const overrideSnippet = `import { ThemeProvider } from "@nemo-ui/ui";

<ThemeProvider
  mode="dark"
  theme={{
    colors: {
      primary: { 500: "#0EA5E9", 600: "#0284C7" },
    },
  }}
>
  <App />
</ThemeProvider>;`;

export function Theming() {
  const t = useSiteText();
  return (
    <DocsLayout>
      <Breadcrumb current={t.theming.current} />
      <header className="site-doc-head">
        <h1>{t.theming.title}</h1>
        <p className="site-doc-summary">
          {t.theming.summaryA} <code className="site-inline-code">--nemo-</code>{" "}
          {t.theming.summaryB}
        </p>
      </header>

      <div className="site-prose">
        <h2 className="site-h2">{t.theming.tokensTitle}</h2>
        <p className="site-p">{t.theming.tokensText}</p>
      </div>
      <CodeBlock code={tokenSnippet} standalone />

      <div className="site-prose">
        <h2 className="site-h2">{t.theming.palettesTitle}</h2>
        <p className="site-p">{t.theming.palettesText}</p>
        <ul>
          {t.theming.palettes.map((palette) => (
            <li key={palette}>{palette}</li>
          ))}
        </ul>

        <h2 className="site-h2">{t.theming.overrideTitle}</h2>
        <p className="site-p">
          {t.theming.overrideTextA} <code className="site-inline-code">theme</code>{" "}
          {t.theming.overrideTextB}
        </p>
      </div>
      <CodeBlock code={overrideSnippet} standalone />

      <div className="site-prose">
        <h2 className="site-h2">{t.theming.darkModeTitle}</h2>
        <p className="site-p">
          {t.theming.darkModeTextA} <code className="site-inline-code">mode</code>{" "}
          {t.theming.darkModeTextB} <code className="site-inline-code">setMode</code>{" "}
          {t.theming.darkModeTextC} <code className="site-inline-code">useTheme()</code>{" "}
          {t.theming.darkModeTextD} <code className="site-inline-code">data-theme</code>{" "}
          {t.theming.darkModeTextE}
        </p>
      </div>
    </DocsLayout>
  );
}

export function ComponentsIndex() {
  const t = useSiteText();
  const { locale } = useLocale();
  const [query, setQuery] = useState("");
  const matches = searchComponents(query, locale);
  const localizedDocs = getLocalizedComponentDocs(locale);
  const localizedGroups = GROUP_ORDER.map((group) => ({
    group,
    docs: localizedDocs.filter((doc) => doc.group === group),
  }));
  const isSearching = query.trim().length > 0;

  const groups = isSearching
    ? GROUP_ORDER.map((group) => ({
        group,
        docs: matches.filter((doc) => doc.group === group),
      })).filter((group) => group.docs.length > 0)
    : localizedGroups;

  return (
    <DocsLayout>
      <Breadcrumb current={t.componentsIndex.current} />
      <header className="site-doc-head">
        <h1>{t.componentsIndex.title}</h1>
        <p className="site-doc-summary">{t.componentsIndex.summary(localizedDocs.length)}</p>
      </header>

      <ComponentSearch value={query} onChange={setQuery} className="site-index-search" />

      {isSearching ? (
        <p className="site-index-status" aria-live="polite">
          {matches.length > 0
            ? t.componentsIndex.matches(matches.length, query.trim())
            : t.componentsIndex.noMatches(query.trim())}
        </p>
      ) : null}

      {groups.map((group) => (
        <section key={group.group}>
          <h2 className="site-h2" id={group.group.toLowerCase().replace(/\s+/g, "-")}>
            {group.group}
          </h2>
          <div className="site-grid">
            {group.docs.map((doc) => (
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
        </section>
      ))}
    </DocsLayout>
  );
}
