import React from "react";

const sizeMap = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-[3px]",
};

export function Loader({ size = "md", label = "Loading..." }) {
  return (
    <div className="inline-flex items-center gap-3 text-campus-text">
      <span
        className={`inline-block animate-spin rounded-full border-campus-accent/20 border-t-campus-accent ${sizeMap[size]}`}
      />
      <span className="text-sm text-campus-muted">{label}</span>
    </div>
  );
}
