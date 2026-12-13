import { useEffect, useState } from "react";
import { Link } from "../router";
import { useSiteText } from "../i18n/siteText";

export interface TocItem {
  id: string;
  label: string;
  /** Kedalaman: 0 = grup («Contoh», «API Reference»), 1 = sub-item menjorok. */
  depth?: 0 | 1;
}

/**
 * Rail kanan "Di halaman ini" untuk halaman komponen.
 * Item diturunkan dari data doc (bukan scrape DOM) supaya selalu sinkron
 * dengan isi halaman. Scrollspy memakai IntersectionObserver pada elemen
 * ber-id yang sama; rootMargin sempit di sekitar sepertiga atas viewport
 * membuat penanda berpindah tepat saat pembaca melewati judul baru.
 */
export function PageToc({ items }: { items: TocItem[] }) {
  const t = useSiteText();
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;
    const ids = items.map((item) => item.id);
    // Garis baca: ~120px di bawah header situs — sama dengan rootMargin
    // observer lama, tapi dihitung dari posisi elemen terhadap viewport
    // supaya hasil di awal halaman (belum ada yang melintasi garis baca)
    // tidak jatuh ke fallback item terakhir.
    const READ_LINE = 120;

    const update = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= READ_LINE) current = id;
        else break;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav className="site-toc" aria-label={t.toc.label}>
      <p className="site-toc__title">{t.toc.title}</p>
      <ul className="site-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={`#${item.id}`}
              className={`site-toc__link${item.depth ? " site-toc__link--sub" : ""}`}
              aria-current={activeId === item.id ? "true" : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
