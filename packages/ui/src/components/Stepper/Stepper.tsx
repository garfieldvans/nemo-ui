import { useCallback, useState } from "react";
import styles from "./Stepper.module.scss";

import type { StepperProps, StepperStepStatus } from "./Stepper.types";
import { clsx } from "../../utils/clsx";

function CheckIcon() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function Stepper({
  steps,
  current: controlledCurrent,
  defaultCurrent = 0,
  onChange,
  orientation = "horizontal",
  className,
  style,
}: StepperProps) {
  const isControlled = controlledCurrent !== undefined;
  const [internalCurrent, setInternalCurrent] = useState(defaultCurrent);
  const current = isControlled ? controlledCurrent : internalCurrent;

  const goTo = useCallback(
    (index: number) => {
      if (!isControlled) setInternalCurrent(index);
      onChange?.(index);
    },
    [isControlled, onChange],
  );

  const statusOf = (index: number, override?: StepperStepStatus): StepperStepStatus => {
    if (override) return override;
    if (index < current) return "complete";
    if (index === current) return "current";
    return "upcoming";
  };

  return (
    <ol
      className={clsx(styles.stepper, styles[`stepper--${orientation}`], className)}
      style={style}
    >
      {steps.map((step, index) => {
        const status = statusOf(index, step.status);
        const isComplete = status === "complete";
        const isCurrent = status === "current";

        const marker = (
          <>
            {isComplete ? (
              <CheckIcon />
            ) : status === "error" ? (
              <span aria-hidden="true">!</span>
            ) : (
              <span aria-hidden="true">{index + 1}</span>
            )}
          </>
        );

        const body = (
          <>
            <span className={styles.marker}>{marker}</span>
            <span className={styles.text}>
              <span className={styles.label}>{step.label}</span>
              {step.description && <span className={styles.description}>{step.description}</span>}
            </span>
          </>
        );

        return (
          <li
            key={index}
            className={clsx(styles.step, styles[`step--${status}`])}
            aria-current={isCurrent ? "step" : undefined}
            data-status={status}
          >
            {isComplete ? (
              <button
                type="button"
                className={styles.action}
                aria-label={`Kembali ke langkah ${index + 1}: ${String(step.label ?? "")}`}
                onClick={() => goTo(index)}
              >
                {body}
              </button>
            ) : (
              <span className={styles.action}>{body}</span>
            )}
            {index < steps.length - 1 && <span aria-hidden="true" className={styles.connector} />}
          </li>
        );
      })}
    </ol>
  );
}

Stepper.displayName = "Stepper";
