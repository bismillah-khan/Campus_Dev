import React, { useState } from "react";
import { Avatar, Badge } from "../../components/ui";

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M15 17h5l-1.4-1.4a2 2 0 0 1-.6-1.4v-3.2a6 6 0 0 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 0 1-6 0m6 0H9" />
    </svg>
  );
}

export function Topbar({
  role,
  userName,
  userAvatar,
  notifications = 0,
  onLogout,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-16 z-30 border-b border-campus-border bg-campus-panel/65 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-campus-muted">Role</p>
          <div className="mt-1">
            <Badge variant="info">{role}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative rounded-soft border border-campus-border bg-campus-panel p-2 text-campus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-campus-accent/45"
            aria-label="Notifications"
          >
            <BellIcon />
            {notifications > 0 ? (
              <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-campus-danger px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {notifications > 9 ? "9+" : notifications}
              </span>
            ) : null}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-soft border border-campus-border bg-campus-panel px-2 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-campus-accent/45"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              <Avatar src={userAvatar} name={userName} size="sm" />
              <span className="hidden text-sm text-campus-text sm:inline">{userName}</span>
            </button>

            {open ? (
              <div className="absolute right-0 mt-2 w-44 rounded-soft border border-campus-border bg-campus-panel p-1 shadow-soft backdrop-blur-xl">
                <button
                  type="button"
                  className="w-full rounded-soft px-3 py-2 text-left text-sm text-campus-text transition-all duration-300 hover:bg-campus-accent/10"
                >
                  Profile
                </button>
                <button
                  type="button"
                  className="w-full rounded-soft px-3 py-2 text-left text-sm text-campus-text transition-all duration-300 hover:bg-campus-accent/10"
                >
                  Settings
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full rounded-soft px-3 py-2 text-left text-sm text-campus-danger transition-all duration-300 hover:bg-campus-danger/10"
                >
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
