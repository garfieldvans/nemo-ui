import { Link } from "../router";
import { useSiteText } from "../i18n/siteText";
import { LICENSE_URL, NPM_URL, REPO_URL, UI_VERSION } from "../siteMeta";

export function SiteFooter() {
  const t = useSiteText();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <div className="site-footer__brand">
            <span className="site-brand__mark" aria-hidden="true">
              N
            </span>
            Nemo UI
          </div>
          <p style={{ margin: "10px 0 0" }}>{t.footer.tagline}</p>
          <p className="site-footer__version">{t.footer.version(UI_VERSION)}</p>
        </div>

        <div className="site-footer__groups">
          <nav className="site-footer__col" aria-label={t.footer.documentation}>
            <p className="site-footer__title">{t.footer.documentation}</p>
            <Link to="/docs">{t.footer.introduction}</Link>
            <Link to="/docs/getting-started">{t.footer.gettingStarted}</Link>
            <Link to="/docs/components">{t.footer.components}</Link>
            <Link to="/playground">{t.footer.playground}</Link>
          </nav>

          <nav className="site-footer__col" aria-label={t.footer.project}>
            <p className="site-footer__title">{t.footer.project}</p>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={NPM_URL} target="_blank" rel="noreferrer">
              npm — @nemo-ui/ui
            </a>
            <a href={LICENSE_URL} target="_blank" rel="noreferrer">
              {t.footer.mitLicense}
            </a>
          </nav>
        </div>

        <p className="site-footer__bottom">{t.footer.bottom(new Date().getFullYear())}</p>
      </div>
    </footer>
  );
}
