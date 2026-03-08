import React from "react";
import { glass } from "./styles";

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
};

export function Avatar({ src, alt = "Avatar", name = "User", size = "md" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`rounded-soft object-cover ${glass} ${sizeMap[size]}`}
      />
    );
  }

  return (
    <div
      className={`grid place-items-center rounded-soft font-semibold text-campus-accent ${glass} ${sizeMap[size]}`}
    >
      {initials}
    </div>
  );
}
