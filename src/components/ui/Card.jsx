import React from "react";
import { glass, transitionBase } from "./styles";

export function Card({ children, className = "" }) {
  return (
    <section
      className={`rounded-card p-5 ${glass} ${transitionBase} hover:shadow-glow ${className}`}
    >
      {children}
    </section>
  );
}
