import { useState } from "react";
import { Badge, Button, Input, Switch, useLocale, useToast } from "@nemo-ui/ui";
import { CodeBlock } from "../components/CodeBlock";
import { componentDocs } from "../docs";
import { getLocalizedDoc } from "../i18n/docsText";
import { useSiteText } from "../i18n/siteText";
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

const featureIcons = [<AccessibilityIcon />, <PaletteIcon />, <CodeIcon />, <FeatherIcon />];

function HeroPreview() {
  const t = useSiteText();
  const toast = useToast();
  const [notify, setNotify] = useState(true);

  return (
    <div className="site-preview">
      <div className="site-preview__bar" aria-hidden="true">
        <span className="site-preview__dot" />
        <span className="site-preview__dot site-preview__dot--yellow" />
        <span className="site-preview__dot site-preview__dot--green" />
        <span className="site-preview__title">{t.home.previewTitle}</span>
      </div>
      <div className="site-preview__body">
        <Input
          label={t.home.emailLabel}
          type="email"
          placeholder={t.home.emailPlaceholder}
          helperText={t.home.emailHelper}
          fullWidth
        />
        <Switch
          label={t.home.notifyLabel}
          checked={notify}
          onChange={(event) => setNotify(event.target.checked)}
          helperText={notify ? t.home.notifyOn : t.home.notifyOff}
        />
        <div className="site-preview__row">
          <Button
            onClick={() =>
              toast.success(t.home.savedTitle, {
                message: t.home.savedMessage,
              })
            }
          >
            {t.home.saveChanges}
          </Button>
          <Button variant="outlined">{t.home.cancel}</Button>
          <Badge color="success">{t.home.activeBadge}</Badge>
        </div>
      </div>
      <p className="site-preview__caption">{t.home.previewCaption}</p>
    </div>
  );
}

export function Home() {
  const t = useSiteText();
  const { locale } = useLocale();
  const docs = componentDocs.map((doc) => getLocalizedDoc(doc, locale));
  const count = docs.length;
  return (
    <>
      <section className="site-hero">
        <div className="site-hero__inner site-hero__grid">
          <div>
            <span className="site-eyebrow">{t.home.heroEyebrow}</span>
            <h1>{t.home.heroTitle}</h1>
            <p className="site-lead">
              {t.home.heroLeadA} {count} {t.home.heroLeadB}
            </p>
            <div className="site-cta-row site-hero__actions">
              <Link to="/docs/getting-started" className="site-button site-button--lg">
                {t.home.getStarted}
              </Link>
              <Link
                to="/docs/components"
                className="site-button site-button--outlined site-button--lg"
              >
                {t.home.exploreComponents}
              </Link>
              <Link to="/playground" className="site-button site-button--text site-button--lg">
                {t.home.openPlayground}
              </Link>
            </div>
            <div className="site-hero__meta">
              <span>{t.home.metaComponents(count)}</span>
              <span>{t.home.metaTypeScript}</span>
              <span>{t.home.metaLightDark}</span>
              <span>{t.home.metaPalettes}</span>
              <span>{t.home.metaNpm(UI_VERSION)}</span>
              <span>{t.home.metaLicense}</span>
            </div>
          </div>
          <HeroPreview />
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section__head">
            <div>
              <h2>{t.home.quickStartTitle}</h2>
              <p>{t.home.quickStartLead}</p>
            </div>
            <Link to="/docs/getting-started" className="site-link">
              {t.home.fullGuide}
            </Link>
          </div>

          <div className="site-docs" style={{ padding: 0, display: "block" }}>
            <p className="site-doc-import__label">{t.home.installStep}</p>
            <CodeBlock code={installSnippet} standalone />
            <p className="site-doc-import__label">{t.home.usageStep}</p>
            <CodeBlock code={usageSnippet} standalone />
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section__head">
            <div>
              <h2>{t.home.whyTitle}</h2>
              <p>{t.home.whyLead}</p>
            </div>
          </div>
          <div className="site-features">
            {t.home.features.map((feature, index) => (
              <div key={feature.title} className="site-card site-feature">
                <div className="site-feature__icon" aria-hidden="true">
                  {featureIcons[index]}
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
              <h2>{t.home.allComponentsTitle}</h2>
              <p>{t.home.allComponentsLead(count)}</p>
            </div>
            <Link to="/docs/components" className="site-link">
              {t.home.seeFullList}
            </Link>
          </div>
          <div className="site-grid">
            {docs.map((doc) => (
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
              <h2>{t.home.ctaTitle}</h2>
              <p>{t.home.ctaLead}</p>
            </div>
            <Link to="/playground" className="site-button site-button--lg">
              {t.home.openPlayground}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
