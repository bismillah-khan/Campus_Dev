import React from "react";
import { Badge, Card } from "../components/ui";

export function PageTemplate({ title, subtitle, scope }) {
  return (
    <div className="space-y-4">
      <Card>
        <p className="text-xs uppercase tracking-[0.16em] text-campus-muted">Campus Portal</p>
        <h1 className="mt-2 text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-campus-muted">{subtitle}</p>
      </Card>
      <Card>
        <p className="text-sm text-campus-muted">Access Scope</p>
        <div className="mt-2">
          <Badge>{scope}</Badge>
        </div>
      </Card>
    </div>
  );
}
