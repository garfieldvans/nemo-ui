import styles from "./EmptyState.module.scss";

import type { EmptyStateProps } from "./EmptyState.types";
import { clsx } from "../../utils/clsx";

export function EmptyState({
  title,
  description,
  icon,
  action,
  align = "center",
  className,
  style,
}: EmptyStateProps) {
  return (
    <div
      className={clsx(styles.emptyState, styles[`emptyState--${align}`], className)}
      style={style}
    >
      {icon && (
        <span aria-hidden="true" className={styles.icon}>
          {icon}
        </span>
      )}
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}

EmptyState.displayName = "EmptyState";
