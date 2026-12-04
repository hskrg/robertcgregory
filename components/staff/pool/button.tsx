/** Small button with the same variants the moved Pool screens use (default, outline; size sm). */
// React in scope so screens that use this also render under the node test runner (classic JSX there).
import React, { type ButtonHTMLAttributes } from "react";

export function Button({
  variant = "default",
  size: _size,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline"; size?: "sm" | "default" }) {
  const base = "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium disabled:pointer-events-none disabled:opacity-50";
  const look = variant === "outline" ? "border border-[#e2ddd3] bg-white text-[#1a2744] hover:bg-[#f7f4ee]" : "bg-[#1a2744] text-white hover:bg-[#24345a]";
  return <button type="button" className={`${base} ${look} ${className}`} {...props} />;
}
