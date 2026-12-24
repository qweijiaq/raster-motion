"use client";

import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  label: string;
  trailing?: React.ReactNode;
}

export function Button({
  variant = "secondary",
  size = "md",
  label,
  trailing,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const sizing =
    size === "sm"
      ? "h-8 px-3.5 text-[12.5px]"
      : size === "lg"
        ? "h-12 px-6 text-[14px]"
        : "h-10 px-4.5 text-[13px]";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-85 font-semibold",
    secondary:
      "bg-[var(--bg-stage)] text-[var(--ink-primary)] hover:bg-[var(--line-subtle)] font-medium",
    ghost:
      "bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-none cursor-pointer select-none whitespace-nowrap transition-[color,background-color,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none ${sizing} ${variants[variant]} ${className}`}
      {...props}
    >
      <span>{label}</span>
      {trailing && <span aria-hidden>{trailing}</span>}
    </button>
  );
}
