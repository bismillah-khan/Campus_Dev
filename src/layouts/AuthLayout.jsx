import React from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

export function AuthLayout({
  title = "Welcome Back",
  subtitle = "Sign in to access your portal workspace.",
  portalName,
  theme = "dark",
  onThemeToggle,
  children,
}) {
  return (
    <div className="min-h-screen bg-campus-bg text-campus-text" style={{ backgroundImage: "var(--campus-grad)" }}>
      <Navbar portalName={portalName} onThemeToggle={onThemeToggle} theme={theme} />
      <main className="mx-auto flex min-h-[calc(100vh-7.5rem)] w-full max-w-[1400px] items-center justify-center px-4 py-8">
        <section className="w-full max-w-md rounded-panel border border-campus-border bg-campus-panel/80 p-6 shadow-soft backdrop-blur-xl">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm text-campus-muted">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
