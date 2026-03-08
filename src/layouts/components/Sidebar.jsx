import React from "react";
import { getRoleMenu } from "../config/navigation";

function MenuIcon({ active }) {
  return (
    <span
      className={`h-2 w-2 rounded-full transition-all duration-300 ${active ? "bg-campus-accent shadow-[0_0_14px_rgba(73,226,255,0.6)]" : "bg-campus-muted/50"}`}
    />
  );
}

export function Sidebar({
  role,
  collapsed,
  onToggleCollapse,
  currentPath,
  onNavigatePath,
}) {
  const groups = getRoleMenu(role);

  return (
    <aside
      className={`hidden shrink-0 border-r border-campus-border bg-campus-panel/70 backdrop-blur-xl transition-all duration-300 ease-smooth md:block ${collapsed ? "w-[92px]" : "w-[280px]"}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between px-4">
          <span
            className={`text-xs font-semibold tracking-[0.2em] text-campus-muted uppercase ${collapsed ? "opacity-0" : "opacity-100"} transition-opacity duration-200`}
          >
            Navigation
          </span>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="rounded-soft border border-campus-border bg-campus-panel px-2 py-1 text-xs text-campus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-campus-accent/45"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? ">>" : "<<"}
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
          {groups.map((group) => (
            <section key={group.section}>
              <p
                className={`px-2 pb-2 text-[11px] tracking-[0.14em] text-campus-muted uppercase ${collapsed ? "hidden" : "block"}`}
              >
                {group.section}
              </p>
              <ul className="space-y-1.5">
                {group.items.map((item) => {
                  const active =
                    currentPath === item.href || currentPath.startsWith(`${item.href}/`);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => onNavigatePath(item.href)}
                        className={`group flex w-full items-center gap-3 rounded-soft border px-3 py-2 text-left text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-campus-accent/45 ${active ? "border-campus-accent/60 bg-campus-accent/10 text-campus-text" : "border-transparent text-campus-muted hover:bg-campus-panel"}`}
                      >
                        <MenuIcon active={active} />
                        <span className={`${collapsed ? "hidden" : "inline"}`}>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>
      </div>
    </aside>
  );
}
