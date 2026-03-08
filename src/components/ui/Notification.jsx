import React from "react";
import { focusRing, glass, transitionBase } from "./styles";

const barMap = {
  info: "from-sky-400 to-campus-accent",
  success: "from-emerald-400 to-campus-success",
  warning: "from-amber-400 to-campus-warning",
  danger: "from-rose-400 to-campus-danger",
};

export function Notification({
  title,
  message,
  variant = "info",
  onClose,
  className = "",
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-card p-4 ${glass} ${transitionBase} hover:-translate-y-0.5 ${className}`}
    >
      <div
        className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${barMap[variant]}`}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-campus-text">{title}</h4>
          <p className="mt-1 text-sm text-campus-muted">{message}</p>
        </div>
        {onClose ? (
          <button
            onClick={onClose}
            className={`rounded-soft px-2 py-1 text-campus-muted hover:bg-white/10 hover:text-campus-text ${focusRing} ${transitionBase}`}
            aria-label="Close notification"
          >
            ✕
          </button>
        ) : null}
      </div>
    </article>
  );
}
