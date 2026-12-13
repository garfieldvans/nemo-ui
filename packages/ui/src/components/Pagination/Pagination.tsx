import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import { useCallback, useState } from "react";
import styles from "./Pagination.module.scss";

import type { PaginationProps } from "./Pagination.types";
import { clsx } from "../../utils/clsx";
import { useLocale } from "../../i18n/LocaleContext";

type PageItem = number | "gap";

/** Jendela halaman: selalu ada 1 terakhir, ellipsis saat ada celah. */
function buildPages(page: number, pageCount: number, siblingCount: number): PageItem[] {
  if (pageCount <= 1 + 2 * siblingCount + 4) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
  const first = 1;
  const last = pageCount;
  const from = Math.max(first + 1, page - siblingCount);
  const to = Math.min(last - 1, page + siblingCount);
  const mid: PageItem[] = [];
  if (from > first + 1) mid.push("gap");
  for (let i = from; i <= to; i += 1) mid.push(i);
  if (to < last - 1) mid.push("gap");
  return [first, ...mid, last];
}

export function Pagination({
  page,
  defaultPage = 1,
  pageCount,
  onChange,
  siblingCount = 1,
  size = "md",
  ariaLabel,
  className,
  style,
}: PaginationProps) {
  const { t } = useLocale();
  const isControlled = page !== undefined;
  const [internalPage, setInternalPage] = useState(defaultPage);
  const current = isControlled ? page : internalPage;

  const goto = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(1, next), pageCount);
      if (!isControlled) setInternalPage(clamped);
      onChange?.(clamped);
    },
    [isControlled, onChange, pageCount],
  );

  const pages = buildPages(current, pageCount, siblingCount);
  const canPrev = current > 1;
  const canNext = current < pageCount;

  const buttonClasses = (active: boolean, extra?: string) =>
    clsx(styles.button, styles[`button--${size}`], active && styles["button--active"], extra);

  return (
    <nav
      aria-label={ariaLabel ?? t.paginationLabel}
      className={clsx(styles.nav, className)}
      style={style}
    >
      <button
        type="button"
        className={buttonClasses(false, styles["button--nav"])}
        aria-label={t.firstPage}
        disabled={!canPrev}
        onClick={() => goto(1)}
      >
        <FiChevronsLeft size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={buttonClasses(false, styles["button--nav"])}
        aria-label={t.previousPage}
        disabled={!canPrev}
        onClick={() => goto(current - 1)}
      >
        <FiChevronLeft size={16} aria-hidden="true" />
      </button>

      {pages.map((item, index) =>
        item === "gap" ? (
          <span
            key={`gap-${index}`}
            className={clsx(styles.gap, size === "sm" && styles["gap--sm"])}
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={buttonClasses(item === current)}
            aria-label={t.page(item)}
            aria-current={item === current ? "page" : undefined}
            onClick={() => goto(item)}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className={buttonClasses(false, styles["button--nav"])}
        aria-label={t.nextPage}
        disabled={!canNext}
        onClick={() => goto(current + 1)}
      >
        <FiChevronRight size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={buttonClasses(false, styles["button--nav"])}
        aria-label={t.lastPage}
        disabled={!canNext}
        onClick={() => goto(pageCount)}
      >
        <FiChevronsRight size={16} aria-hidden="true" />
      </button>
    </nav>
  );
}

Pagination.displayName = "Pagination";
