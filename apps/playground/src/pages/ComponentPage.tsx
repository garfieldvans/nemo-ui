import { PropTable } from "../components/CodeBlock";
import { CodeBlock } from "../components/CodeBlock";
import { Example } from "../components/Example";
import type { TocItem } from "../components/PageToc";
import { componentDocs } from "../docs";
import { getLocalizedDoc } from "../i18n/docsText";
import { useLocale } from "@nemo-ui/ui";
import { useSiteText } from "../i18n/siteText";
import type { ComponentDoc } from "../docs/types";
import { Link } from "../router";
import { DocsLayout } from "./Docs";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ComponentPage({ doc: sourceDoc }: { doc: ComponentDoc }) {
  const t = useSiteText();
  const { locale } = useLocale();
  const doc = getLocalizedDoc(sourceDoc, locale);
  const index = componentDocs.findIndex((item) => item.slug === doc.slug);
  const previous = index > 0 ? componentDocs[index - 1] : undefined;
  const next =
    index >= 0 && index < componentDocs.length - 1 ? componentDocs[index + 1] : undefined;

  const toc: TocItem[] = [
    { id: "contoh", label: t.componentPage.examples },
    ...doc.examples.map((example) => ({
      id: example.id,
      label: example.title,
      depth: 1 as const,
    })),
    { id: "api", label: t.componentPage.apiReference },
    ...(doc.sections ?? []).map((section) => ({
      id: `api-${slugify(section.title)}`,
      label: section.title,
      depth: 1 as const,
    })),
  ];

  return (
    <DocsLayout toc={toc}>
      <nav className="site-breadcrumb" aria-label="Breadcrumb">
        <Link to="/docs">{t.breadcrumb.documentation}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/docs/components">{t.breadcrumb.components}</Link>
        <span aria-hidden="true">/</span>
        <span>{doc.name}</span>
      </nav>

      <header className="site-doc-head">
        <h1>{doc.name}</h1>
        <p className="site-doc-summary">{doc.summary}</p>
        <div className="site-doc-import">
          <p className="site-doc-import__label">Import</p>
          <CodeBlock code={`import { ${doc.name} } from "@nemo-ui/ui";`} standalone hideCopy />
        </div>
      </header>

      <h2 className="site-h2" id="contoh">
        {t.componentPage.examples}
      </h2>
      {doc.examples.map((example) => (
        <section key={example.id}>
          <h3 className="site-h3">{example.title}</h3>
          {example.description && <p className="site-p">{example.description}</p>}
          <Example example={example} />
        </section>
      ))}

      <h2 className="site-h2" id="api">
        API Reference
      </h2>
      <p className="site-p">{t.componentPage.apiIntro}</p>
      <PropTable title={doc.name} rows={doc.props} />

      {doc.sections?.map((section) => (
        <section key={section.title} id={`api-${slugify(section.title)}`}>
          <h3 className="site-h3">{section.title}</h3>
          <PropTable title={section.title} rows={section.rows} />
        </section>
      ))}

      {doc.notes && doc.notes.length > 0 && (
        <div className="site-prose">
          {doc.notes.map((note) => (
            <p key={note} className="site-p">
              {note}
            </p>
          ))}
        </div>
      )}

      <nav className="site-pager" aria-label={t.pager.label}>
        {previous ? (
          <Link to={`/docs/components/${previous.slug}`} className="site-pager__link">
            <span className="site-pager__label">{t.pager.previous}</span>
            <span className="site-pager__name">{previous.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/docs/components/${next.slug}`}
            className="site-pager__link site-pager__link--next"
          >
            <span className="site-pager__label">{t.pager.next}</span>
            <span className="site-pager__name">{next.name}</span>
          </Link>
        )}
      </nav>
    </DocsLayout>
  );
}
