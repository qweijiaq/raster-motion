"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export interface TabLineOption<T extends string> {
  value: T;
  label: string;
}

interface TabLineProps<T extends string> {
  ariaLabel: string;
  options: TabLineOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Minimal frameless Swiss tabs with a gliding hairline indicator.
 * Pure CSS transform + width transition; minimal native measurement.
 */
export function TabLine<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  size = "sm",
  className = "",
}: TabLineProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const idx = options.findIndex((o) => o.value === value);
    const btn = refs.current[idx];
    if (!btn) return;
    const rail = groupRef.current;
    if (
      rail &&
      rail.scrollWidth > rail.clientWidth &&
      (btn.offsetLeft < rail.scrollLeft ||
        btn.offsetLeft + btn.offsetWidth > rail.scrollLeft + rail.clientWidth)
    )
      rail.scrollLeft =
        btn.offsetLeft - (rail.clientWidth - btn.offsetWidth) / 2;
    setBar((prev) =>
      prev?.left === btn.offsetLeft && prev.width === btn.offsetWidth
        ? prev
        : { left: btn.offsetLeft, width: btn.offsetWidth },
    );
  }, [options, value]);

  useLayoutEffect(() => {
    measure();
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, [measure]);

  useEffect(() => {
    const el = groupRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    refs.current.forEach((btn) => {
      if (btn) ro.observe(btn);
    });
    return () => ro.disconnect();
  }, [measure]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === "End"
        ? options.length - 1
        : e.key === "Home"
          ? 0
          : (idx + (e.key === "ArrowRight" ? 1 : -1) + options.length) %
            options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  const textSize = size === "sm" ? "text-[13px] pb-2" : "text-[14px] pb-2.5";

  return (
    <div
      ref={groupRef}
      role="tablist"
      style={{
        minWidth: 0,
        maxWidth: "100%",
        overflowX: "auto",
        scrollbarWidth: "none",
        overscrollBehaviorX: "contain",
      }}
      aria-label={ariaLabel}
      className={`relative inline-flex items-center gap-5 ${className}`}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            style={{ flexShrink: 0 }}
            key={opt.value}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap transition-colors duration-[180ms] ${textSize} ${
              active
                ? "text-[var(--ink-primary)] font-semibold"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium"
            }`}
          >
            {opt.label}
          </button>
        );
      })}

      {bar && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-1px] left-0 h-[1.5px] bg-[var(--ink-primary)] ${
            ready
              ? "transition-[transform,width] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              : ""
          }`}
          style={{
            bottom: 0,
            left: 0,
            transform: `translateX(${bar.left}px)`,
            width: `${bar.width}px`,
          }}
        />
      )}
    </div>
  );
}
