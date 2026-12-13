import { Example } from "../components/Example";
import { componentDocs } from "../docs";
import { useLocale } from "@nemo-ui/ui";
import { getLocalizedDoc } from "../i18n/docsText";
import { useSiteText } from "../i18n/siteText";
import { Link } from "../router";
import { DocsLayout } from "./Docs";

export function Playground() {
  const t = useSiteText();
  const { locale } = useLocale();
  const docs = componentDocs.map((doc) => getLocalizedDoc(doc, locale));
  return (
    <DocsLayout>
      <nav className="site-breadcrumb" aria-label="Breadcrumb">
        <Link to="/docs">{t.breadcrumb.documentation}</Link>
        <span aria-hidden="true">/</span>
        <span>Playground</span>
      </nav>

      <header className="site-doc-head">
        <h1>Playground</h1>
        <p className="site-doc-summary">{t.playground.summary}</p>
      </header>

      {docs.map((doc) => (
        <section key={doc.slug} id={doc.slug} style={{ marginTop: 56 }}>
          <h2 className="site-h2" style={{ marginTop: 0 }}>
            <Link to={`/docs/components/${doc.slug}`} style={{ color: "inherit" }}>
              {doc.name}
            </Link>
          </h2>
          <p className="site-p" style={{ marginTop: 0 }}>
            {doc.summary}{" "}
            <Link to={`/docs/components/${doc.slug}`} className="site-link">
              {t.playground.readApi}
            </Link>
          </p>
          {doc.examples.map((example) => (
            <Example key={example.id} example={example} idPrefix={doc.slug} />
          ))}
        </section>
      ))}
    </DocsLayout>
  );
}
