import { FiX } from "react-icons/fi";
import { useState } from "react";
import { useLocale } from "@nemo-ui/ui";
import { componentDocs, searchComponents } from "../docs";
import { useSiteText } from "../i18n/siteText";
import { Link, useRoute } from "../router";
import { ComponentSearch } from "./ComponentSearch";

export function SiteSidebar({
  open = false,
  onClose,
  onNavigate,
}: {
  open?: boolean;
  onClose?: () => void;
  onNavigate?: () => void;
}) {
  const t = useSiteText();
  const { locale } = useLocale();
  const startLinks = [
    { href: "/docs", label: t.sidebar.introduction },
    { href: "/docs/getting-started", label: t.sidebar.gettingStarted },
    { href: "/docs/theming", label: t.sidebar.theming },
    { href: "/docs/components", label: t.sidebar.allComponents },
    { href: "/playground", label: t.footer.playground },
  ];
  const path = useRoute();
  const [query, setQuery] = useState("");
  const matches = searchComponents(query, locale);
  const isSearching = query.trim().length > 0;

  return (
    <aside
      id="site-sidebar"
      className={`site-sidebar${open ? " is-open" : ""}`}
      aria-label={t.sidebar.navLabel}
    >
      <div className="site-sidebar__top">
        <div className="site-sidebar__head">
          <p className="site-sidebar__title">{t.sidebar.title}</p>
          <button
            type="button"
            className="site-sidebar__close"
            aria-label={t.sidebar.closeNav}
            onClick={onClose}
          >
            <FiX size={16} aria-hidden="true" />
          </button>
        </div>
        {/* Halaman indeks punya kolom pencarian sendiri untuk grid komponen. */}
        {path === "/docs/components" ? null : <ComponentSearch value={query} onChange={setQuery} />}
      </div>

      <div className="site-sidebar__scroll">
        <div className="site-sidebar__group">
          <p className="site-sidebar__title">{t.sidebar.start}</p>
          {startLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="site-sidebar__link"
              aria-current={path === link.href ? "page" : undefined}
              onClick={onNavigate}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="site-sidebar__group">
          <p className="site-sidebar__title">
            {t.sidebar.components}
            <span className="site-sidebar__count" aria-live="polite">
              {isSearching ? t.sidebar.results(matches.length) : componentDocs.length}
            </span>
          </p>
          {matches.map((doc) => {
            const href = `/docs/components/${doc.slug}`;
            return (
              <Link
                key={doc.slug}
                to={href}
                className="site-sidebar__link"
                aria-current={path === href ? "page" : undefined}
                onClick={onNavigate}
              >
                {doc.name}
              </Link>
            );
          })}
          {matches.length === 0 ? (
            <p className="site-sidebar__empty" role="status">
              {t.sidebar.noMatches(query.trim())}
            </p>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
