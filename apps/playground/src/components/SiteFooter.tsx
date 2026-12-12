import { Link } from "../router";
import { LICENSE_URL, NPM_URL, REPO_URL, UI_VERSION } from "../siteMeta";

export function SiteFooter() {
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
          <p style={{ margin: "10px 0 0" }}>
            Komponen React beraksesibilitas tinggi, bertema token.
          </p>
          <p className="site-footer__version">v{UI_VERSION} · Lisensi MIT · Open source</p>
        </div>

        <div className="site-footer__groups">
          <nav className="site-footer__col" aria-label="Dokumentasi">
            <p className="site-footer__title">Dokumentasi</p>
            <Link to="/docs">Pengenalan</Link>
            <Link to="/docs/getting-started">Memulai</Link>
            <Link to="/docs/components">Komponen</Link>
            <Link to="/playground">Playground</Link>
          </nav>

          <nav className="site-footer__col" aria-label="Proyek">
            <p className="site-footer__title">Proyek</p>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={NPM_URL} target="_blank" rel="noreferrer">
              npm — @nemo-ui/ui
            </a>
            <a href={LICENSE_URL} target="_blank" rel="noreferrer">
              Lisensi MIT
            </a>
          </nav>
        </div>

        <p className="site-footer__bottom">
          © {new Date().getFullYear()} Nemo UI — komponen React bertema token, dari tombol sampai
          tabel data.
        </p>
      </div>
    </footer>
  );
}
