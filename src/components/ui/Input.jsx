import React from "react";
import { focusRing, glass, transitionBase } from "./styles";

export function Input({
  label,
  error,
  helperText,
  containerClassName = "",
  className = "",
  ...props
}) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {label ? (
        <label className="mb-1.5 block text-sm font-medium text-campus-text">
          {label}
        </label>
      ) : null}
      <input
        className={`w-full rounded-soft px-4 py-2.5 text-campus-text placeholder:text-campus-muted ${glass} ${transitionBase} ${focusRing} ${error ? "border-campus-danger/80" : "focus-visible:border-campus-accent/70"} ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1 text-xs text-campus-danger">{error}</p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-campus-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
