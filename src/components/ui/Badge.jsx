import React from "react";
import { transitionBase } from "./styles";

const variantMap = {
  info: "border-campus-accent/40 bg-campus-accent/10 text-campus-accent",
  success: "border-campus-success/40 bg-campus-success/10 text-campus-success",
  warning: "border-campus-warning/40 bg-campus-warning/10 text-campus-warning",
  danger: "border-campus-danger/40 bg-campus-danger/10 text-campus-danger",
};

export function Badge({ children, variant = "info", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${transitionBase} ${variantMap[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
