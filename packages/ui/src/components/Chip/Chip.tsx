import styles from "./Chip.module.scss";
import type { ChipProps } from "./Chip.types";
import { clsx } from "../../utils/clsx";

function RemoveIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function Chip({
  children,
  color = "primary",
  variant = "filled",
  size = "md",
  onClick,
  removeLabel,
  onRemove,
  disabled = false,
  className,
  style,
}: ChipProps) {
  // Struktur selalu valid: wrapper <span> luar, label di tengah, tombol
  // hapus sebagai sibling — tidak pernah ada <button> di dalam <button>.
  // Label hanya jadi <button type="button"> bila onClick diisi; tanpa itu
  // chip presentational (<span>) seperti Badge, bukan button palsu.
  const clickable = typeof onClick === "function";
  const showRemove = typeof onRemove === "function";

  const classNames = clsx(
    styles.chip,
    styles[`chip--${variant}`],
    styles[`chip--${color}`],
    styles[`chip--${size}`],
    clickable && styles["chip--clickable"],
    disabled && styles["chip--disabled"],
    className,
  );

  const label = clickable ? (
    <button type="button" className={styles["chip-label"]} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  ) : (
    <span>{children}</span>
  );

  return (
    <span className={classNames} style={style}>
      {label}
      {showRemove && (
        <button
          type="button"
          className={styles["chip-remove"]}
          aria-label={removeLabel ?? `Hapus ${typeof children === "string" ? children : "chip"}`}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            onRemove?.();
          }}
        >
          <RemoveIcon />
        </button>
      )}
    </span>
  );
}

Chip.displayName = "Chip";
