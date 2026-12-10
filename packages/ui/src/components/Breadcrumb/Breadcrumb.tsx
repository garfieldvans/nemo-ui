import styles from "./Breadcrumb.module.scss";

import type { BreadcrumbProps } from "./Breadcrumb.types";
import { clsx } from "../../utils/clsx";

export function Breadcrumb({
  items,
  separator = "›",
  size = "md",
  ariaLabel = "Breadcrumb",
  className,
  style,
}: BreadcrumbProps) {
  return (
    <nav aria-label={ariaLabel} className={clsx(styles.nav, className)} style={style}>
      <ol className={clsx(styles.list, styles[`list--${size}`])}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const label = <span className={styles.label}>{item.label}</span>;

          let content: React.ReactNode;
          if (isLast) {
            // Halaman saat ini: bukan link, ditandai aria-current="page".
            content = (
              <span aria-current="page" className={clsx(styles.link, styles["link--current"])}>
                {label}
              </span>
            );
          } else if (item.href) {
            content = (
              <a
                href={item.href}
                className={clsx(styles.link, item.disabled && styles["link--disabled"])}
                onClick={item.onClick}
                aria-disabled={item.disabled || undefined}
              >
                {label}
              </a>
            );
          } else {
            content = (
              <button
                type="button"
                className={clsx(styles.link, item.disabled && styles["link--disabled"])}
                onClick={item.onClick}
                disabled={item.disabled}
              >
                {label}
              </button>
            );
          }

          return (
            <li key={index} className={styles.item}>
              {content}
              {!isLast && (
                <span aria-hidden="true" className={styles.separator}>
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

Breadcrumb.displayName = "Breadcrumb";
