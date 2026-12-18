"use client";

import type { HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute } from "react";

interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: HTMLInputAutoCompleteAttribute;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  inputClassName?: string;
}

export function FormField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  placeholder,
  error,
  disabled = false,
  inputClassName = "",
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-on-surface">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 block h-11 w-full rounded-lg border bg-surface-card px-3.5 text-sm text-on-surface placeholder:text-on-surface-muted/70 transition-colors focus:outline-none focus:ring-2 disabled:bg-surface-subtle disabled:text-on-surface-muted ${
          error
            ? "border-error focus:border-error focus:ring-error/15"
            : "border-outline-strong focus:border-primary focus:ring-primary/15"
        } ${inputClassName}`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-on-error-container">
          {error}
        </p>
      ) : null}
    </div>
  );
}
