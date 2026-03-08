import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { Footer } from "./components/Footer";

export function DashboardLayout({
  role = "Student",
  userName = "Campus User",
  userAvatar,
  notifications = 0,
  portalName,
  theme = "dark",
  onThemeToggle,
  onLogout,
  currentPath,
  onNavigatePath,
  children,
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-campus-bg text-campus-text" style={{ backgroundImage: "var(--campus-grad)" }}>
      <Navbar portalName={portalName} onThemeToggle={onThemeToggle} theme={theme} />
      <div className="mx-auto flex max-w-[1400px]">
        <Sidebar
          role={role}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          currentPath={currentPath}
          onNavigatePath={onNavigatePath}
        />
        <div className="flex min-h-[calc(100vh-4rem)] min-w-0 flex-1 flex-col">
          <Topbar
            role={role}
            userName={userName}
            userAvatar={userAvatar}
            notifications={notifications}
            onLogout={onLogout}
          />
          <main className="flex-1 p-4 sm:p-6">{children}</main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
