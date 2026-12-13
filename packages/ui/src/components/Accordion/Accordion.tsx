import { FiChevronDown } from "react-icons/fi";
import { useCallback, useId, useState } from "react";
import styles from "./Accordion.module.scss";

import type { AccordionProps } from "./Accordion.types";
import { clsx } from "../../utils/clsx";

export function Accordion({
  items,
  value: controlledValue,
  defaultValue,
  onChange,
  multiple = false,
  collapsible = true,
  variant = "bordered",
  className,
  style,
}: AccordionProps) {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue ?? []);
  const openValues = isControlled ? controlledValue : internalValue;

  const baseId = useId().replace(/:/g, "");
  const headerId = (v: string) => `${baseId}-header-${v}`;
  const panelId = (v: string) => `${baseId}-panel-${v}`;

  const toggle = useCallback(
    (itemValue: string) => {
      const isOpen = openValues.includes(itemValue);
      let next: string[];
      if (multiple) {
        next = isOpen ? openValues.filter((v) => v !== itemValue) : [...openValues, itemValue];
      } else if (isOpen) {
        next = collapsible ? [] : [itemValue];
      } else {
        next = [itemValue];
      }
      if (!isControlled) setInternalValue(next);
      onChange?.(next);
    },
    [openValues, multiple, collapsible, isControlled, onChange],
  );

  return (
    <div
      className={clsx(styles.accordion, styles[`accordion--${variant}`], className)}
      style={style}
    >
      {items.map((item) => {
        const open = openValues.includes(item.value);
        return (
          <div key={item.value} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                type="button"
                id={headerId(item.value)}
                className={styles.header}
                aria-expanded={open}
                aria-controls={panelId(item.value)}
                aria-disabled={item.disabled || undefined}
                disabled={item.disabled}
                onClick={() => toggle(item.value)}
              >
                <span className={styles.title}>{item.title}</span>
                <span
                  aria-hidden="true"
                  className={clsx(styles.chevron, open && styles["chevron--open"])}
                >
                  <FiChevronDown size={16} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId(item.value)}
              role="region"
              aria-labelledby={headerId(item.value)}
              hidden={!open}
              className={styles.panel}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

Accordion.displayName = "Accordion";
