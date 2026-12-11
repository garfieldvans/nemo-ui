import styles from "./IconButton.module.scss";

import { Button } from "../Button/Button";
import type { IconButtonProps } from "./IconButton.types";
import { clsx } from "../../utils/clsx";

export function IconButton({
  label,
  variant = "filled",
  color = "primary",
  size = "md",
  type = "button",
  className,
  title,
  "aria-label": ariaLabel,
  children,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      color={color}
      size={size}
      type={type}
      aria-label={ariaLabel ?? label}
      title={title ?? label}
      className={clsx(styles.iconButton, styles[`iconButton--${size}`], className)}
      {...props}
    >
      {children}
    </Button>
  );
}

IconButton.displayName = "IconButton";
