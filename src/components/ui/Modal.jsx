import React from "react";
import { focusRing, glass, transitionBase } from "./styles";

export function Modal({ isOpen, onClose, title, children, footer }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/65 p-4 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full max-w-lg rounded-panel p-5 ${glass} ${transitionBase}`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-campus-text">{title}</h3>
          <button
            onClick={onClose}
            className={`rounded-soft px-2 py-1 text-campus-muted hover:bg-white/10 hover:text-campus-text ${focusRing} ${transitionBase}`}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className="text-sm text-campus-text">{children}</div>
        {footer ? <div className="mt-5 flex justify-end gap-2">{footer}</div> : null}
      </div>
    </div>
  );
}
