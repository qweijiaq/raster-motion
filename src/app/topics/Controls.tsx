"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
// Only the live example reports actions. Independent kits and study copies
// run without a host, and never pass document or file contents upstream.
export type ExampleProps = {
  lesson?: number;
  autoDemo?: boolean;
  reducedMotion?: boolean;
  onStudy?: (index: number) => void;
};
export function Track({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  label,
  set,
  children,
  desc,
}: {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  label: string;
  desc?: string;
  set: (x: number) => void;
  children?: ReactNode;
}) {
  const pointer = useRef<number | null>(null);
  function update(n: number) {
    set(
      Math.max(
        min,
        Math.min(
          max,
          Number((min + Math.round((n - min) / step) * step).toFixed(4)),
        ),
      ),
    );
  }
  function seek(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    update(min + ((e.clientX - r.left) / r.width) * (max - min));
  }
  return (
    <div
      tabIndex={0}
      role="slider"
      aria-label={label}
      aria-valuetext={desc}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      className="issue-track"
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        pointer.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        seek(e);
      }}
      onPointerMove={(e) => {
        if (e.pointerId === pointer.current) seek(e);
      }}
      onLostPointerCapture={() => (pointer.current = null)}
      onKeyDown={(e) => {
        const v: Record<string, number> = {
          Home: min,
          End: max,
          ArrowRight: value + step,
          ArrowLeft: value - step,
          ArrowUp: value + step,
          ArrowDown: value - step,
        };
        if (Object.hasOwn(v, e.key)) {
          e.preventDefault();
          update(v[e.key]);
        }
      }}
    >
      {children || (
        <span>
          <i style={{ width: (100 * (value - min)) / (max - min) + "%" }} />
        </span>
      )}
    </div>
  );
}
export function Segments({
  options,
  value,
  set,
  label,
  disabled = [],
}: {
  options: string[];
  value: number;
  set: (i: number) => void;
  label: string;
  disabled?: number[];
}) {
  const group = useRef<HTMLDivElement>(null);
  const last = useRef(value);
  useLayoutEffect(() => {
    const parent = group.current;
    const old = parent?.children[last.current] as HTMLElement | undefined;
    const current = parent?.children[value] as HTMLElement | undefined;
    last.current = value;
    const mark = current?.querySelector(".option-mark");
    if (
      !old ||
      !current ||
      old === current ||
      !mark ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const from = old.getBoundingClientRect(),
      to = current.getBoundingClientRect();
    if (to.width && from.width && Math.abs(from.y - to.y) < 3) {
      mark.animate(
        [
          {
            transformOrigin: "0 0",
            transform:
              "translateX(" +
              (from.x - to.x) +
              "px) scaleX(" +
              from.width / to.width +
              ")",
          },
          { transformOrigin: "0 0", transform: "none" },
        ],
        { duration: 310, easing: "cubic-bezier(.18,.76,.2,1)" },
      );
    }
  }, [value]);
  return (
    <div
      ref={group}
      role="radiogroup"
      aria-label={label}
      className="edition-options"
    >
      {options.map((opt, i) => (
        <button
          type="button"
          key={opt}
          role="radio"
          aria-checked={value === i}
          tabIndex={i === value ? 0 : -1}
          disabled={disabled.includes(i)}
          onClick={() => set(i)}
          onKeyDown={(e) => {
            if (
              !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
                e.key,
              )
            )
              return;
            e.preventDefault();
            const d = /Left|Up/.test(e.key) ? -1 : 1;
            let j = i;
            for (let k = 0; k < options.length; k++) {
              j = (j + d + options.length) % options.length;
              if (!disabled.includes(j)) break;
            }
            set(j);
            (
              e.currentTarget.parentElement?.children[j] as HTMLButtonElement
            )?.focus();
          }}
        >
          {i === value && <span className="option-mark" aria-hidden />}
          <span>{opt}</span>
        </button>
      ))}
    </div>
  );
}
export function CopySource({
  source,
  label = "复制代码",
}: {
  source: string;
  label?: string;
}) {
  const [msg, update] = useState("");
  const done = msg === "已复制";
  return (
    <button
      className={"issue-copy" + (done ? " is-copied" : "")}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(source);
          update("已复制");
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("rm:toast", {
                detail: { text: "已复制到剪贴板", durationMs: 2000 },
              }),
            );
          }
        } catch {
          const pre = document.createElement("textarea");
          pre.value = source;
          pre.setAttribute("aria-label", "手动复制代码");
          pre.style.cssText =
            "width:100%;height:130px;background:var(--mist);padding:12px;border:0;font:13px var(--font-mono)";
          const box = document.querySelector(".source-desk,.motion-desk");
          if (box) {
            box.append(pre);
            pre.focus();
            pre.select();
            pre.onblur = () => pre.remove();
          }
          update("已选中，手动复制");
        }
        setTimeout(() => update(""), 1800);
      }}
    >
      <svg className="copy-glyph" viewBox="0 0 16 16" aria-hidden>
        <g className="copy-sheets">
          <rect x="5" y="5" width="8" height="9" rx="1.5" />
          <path d="M3 10V3.5A1.5 1.5 0 0 1 4.5 2H10" />
        </g>
        <path className="copy-check" pathLength="1" d="M3 8.5L6.5 12L13 4.5" />
      </svg>
      <span>{msg || label}</span>
    </button>
  );
}
