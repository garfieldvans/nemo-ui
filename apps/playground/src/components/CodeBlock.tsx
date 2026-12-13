import { FiCheck, FiCopy } from "react-icons/fi";
import { useCallback, useState } from "react";
import type { PropRow } from "../docs/types";
import { useSiteText } from "../i18n/siteText";

interface CodeBlockProps {
  code: string;
  /** Tambahkan border + margin bila blok kode berdiri sendiri. */
  standalone?: boolean;
  /** Sembunyikan tombol salin untuk blok yang sangat pendek. */
  hideCopy?: boolean;
}

export function CodeBlock({ code, standalone, hideCopy }: CodeBlockProps) {
  const t = useSiteText();
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {
        // Clipboard bisa diblokir — diamkan saja, kode tetap bisa diseleksi.
      });
  }, [code]);

  return (
    <pre className={`site-code${standalone ? " site-code--standalone" : ""}`}>
      <code>{code}</code>
      {!hideCopy && (
        <button
          type="button"
          className="site-copy"
          onClick={copy}
          aria-label={copied ? t.code.codeCopied : t.code.copyCode}
          title={copied ? t.code.codeCopied : t.code.copyCode}
        >
          {copied ? (
            <FiCheck size={12} aria-hidden="true" />
          ) : (
            <FiCopy size={12} aria-hidden="true" />
          )}
        </button>
      )}
    </pre>
  );
}

export function PropTable({ title, rows }: { title: string; rows: PropRow[] }) {
  const t = useSiteText();
  return (
    <div className="site-props">
      <div className="site-props__scroll">
        <table>
          <caption
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
              whiteSpace: "nowrap",
            }}
          >
            {title} {t.code.propsSuffix}
          </caption>
          <thead>
            <tr>
              <th scope="col">{t.code.prop}</th>
              <th scope="col">{t.code.type}</th>
              <th scope="col">{t.code.default}</th>
              <th scope="col">{t.code.description}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td className="site-props__name">{row.name}</td>
                <td className="site-props__type">{row.type}</td>
                <td className="site-props__default">{row.default ?? "—"}</td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
