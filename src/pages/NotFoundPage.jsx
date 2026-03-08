import React from "react";
import { Link } from "react-router-dom";
import { Button, Card } from "../components/ui";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-campus-bg px-4 py-10 text-campus-text" style={{ backgroundImage: "var(--campus-grad)" }}>
      <div className="mx-auto max-w-xl">
        <Card>
          <p className="text-xs uppercase tracking-[0.2em] text-campus-muted">Error</p>
          <h1 className="mt-2 text-3xl font-semibold">404 - Page Not Found</h1>
          <p className="mt-3 text-sm text-campus-muted">
            The page you requested does not exist or you may not have access.
          </p>
          <div className="mt-5">
            <Link to="/">
              <Button>Go to Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
