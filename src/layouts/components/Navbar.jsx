import React from "react";
import { Button } from "../../components/ui";

export function Navbar({ portalName = "Campus Portal", onThemeToggle, theme = "dark" }) {
  return (
    <header className="sticky top-0 z-40 border-b border-campus-border bg-campus-panel/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-campus-accent shadow-[0_0_18px_rgba(73,226,255,0.65)]" />
          <p className="text-sm font-semibold tracking-[0.18em] text-campus-muted uppercase">
            {portalName}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onThemeToggle}>
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </Button>
      </div>
    </header>
  );
}
