import React from "react";
import { focusRing, glass, transitionBase } from "./styles";

const variantMap = {
  primary:
    "bg-campus-accent/90 text-slate-950 hover:bg-campus-accent hover:shadow-glow",
  secondary:
    "bg-white/10 text-campus-text hover:bg-white/15 hover:border-white/30",
  ghost: "bg-transparent text-campus-text hover:bg-white/10",
  danger: "bg-campus-danger/90 text-white hover:bg-campus-danger",
};

const sizeMap = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-soft font-medium ${glass} ${transitionBase} ${focusRing} ${variantMap[variant]} ${sizeMap[size]} hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
