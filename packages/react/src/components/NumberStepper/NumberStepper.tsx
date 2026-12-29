import { useId, type ReactNode } from 'react';
import { AcIcon, Minus, Plus } from '@acviss/icons';
import { cx } from '../../utils/cx';
import styles from './NumberStepper.module.css';

export interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  label?: ReactNode;
  required?: boolean;
  min?: number;
  max?: number;
  /** How much the minus and plus buttons change the number. Default 1. */
  step?: number;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

const clamp = (n: number, min?: number, max?: number) =>
  Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));

/** A number box with minus and plus buttons (Figma: Stepper). */
export function NumberStepper({
  value,
  onChange,
  label,
  required,
  min,
  max,
  step = 1,
  supportingText,
  error,
  disabled,
  id,
  className,
}: NumberStepperProps) {
  const auto = useId();
  const fid = id ?? auto;
  const set = (n: number) => onChange(clamp(n, min, max));
  return (
    <div
      className={cx(
        'ac-root',
        styles.root,
        error && styles.error,
        disabled && styles.disabled,
        className,
      )}
    >
      {label && (
        <label htmlFor={fid} className={styles.label}>
          {label}
          {required && <span aria-hidden="true">*</span>}
        </label>
      )}
      <div className={styles.row}>
        <button
          type="button"
          className={styles.btn}
          aria-label="Decrease"
          disabled={disabled || (min !== undefined && value <= min)}
          onClick={() => set(value - step)}
        >
          <AcIcon icon={Minus} size={24} />
        </button>
        <input
          id={fid}
          className={styles.input}
          type="number"
          inputMode="numeric"
          value={Number.isNaN(value) ? '' : value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          required={required}
          aria-invalid={error || undefined}
          aria-describedby={supportingText ? `${fid}-supporting` : undefined}
          onChange={(e) => (e.target.value === '' ? onChange(NaN) : set(Number(e.target.value)))}
        />
        <button
          type="button"
          className={styles.btn}
          aria-label="Increase"
          disabled={disabled || (max !== undefined && value >= max)}
          onClick={() => set(value + step)}
        >
          <AcIcon icon={Plus} size={24} />
        </button>
      </div>
      {supportingText && (
        <p id={`${fid}-supporting`} className={styles.supporting}>
          {supportingText}
        </p>
      )}
    </div>
  );
}
