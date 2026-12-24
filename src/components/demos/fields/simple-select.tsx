"use client";
import React, { useId, useState, useEffect, useRef } from "react";

export type Option = { value: string; label: string; disabled?: boolean };
export type SelectProps = {
  label: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  duration?: number;
  compact?: boolean;
};

/** Controlled value. The highlighted candidate is private until confirmed. */
export function Select({
  label,
  options,
  value,
  onChange,
  disabled = false,
  placeholder = "—",
  duration = 260,
  compact = false,
}: SelectProps) {
  const id = useId(),
    box = useRef<HTMLDivElement>(null);
  const [open, show] = useState(false),
    [cursor, point] = useState(-1);
  const current = options.findIndex((o) => o.value === value);
  const enabled = options.map((_, i) => i).filter((i) => !options[i].disabled);
  const locked = disabled || !enabled.length;
  const active = enabled.includes(cursor)
    ? cursor
    : enabled.includes(current)
      ? current
      : enabled[0];
  const visible = open && !locked;
  useEffect(() => {
    if (locked) show(false);
  }, [locked]);
  useEffect(() => {
    if (!visible) return;
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) show(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [visible]);
  useEffect(() => {
    if (!visible) return;
    const panel = box.current?.querySelector<HTMLElement>("[role=listbox]");
    const row = panel?.querySelector<HTMLElement>("[data-active=true]");
    if (panel && row) {
      if (row.offsetHeight >= panel.clientHeight) {
        panel.scrollTop = row.offsetTop;
        return;
      }
      if (row.offsetTop < panel.scrollTop) panel.scrollTop = row.offsetTop;
      else if (
        row.offsetTop + row.offsetHeight >
        panel.clientHeight + panel.scrollTop
      )
        panel.scrollTop = row.offsetTop + row.offsetHeight - panel.clientHeight;
    }
  }, [visible, active]);
  function commit(i: number) {
    if (locked || !enabled.includes(i)) return;
    show(false);
    if (i !== current) onChange(options[i].value);
  }
  return (
    <div
      className="rm-picker"
      ref={box}
      data-compact={compact}
      data-open={visible}
      style={{ "--pick-time": duration + "ms" } as React.CSSProperties}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
    >
      <style>{`
 .rm-picker{position:relative;min-width:0;max-width:100%;overflow-wrap:anywhere;font:inherit;color:inherit;--pick-bg:var(--bg-canvas,Canvas);--pick-ease:cubic-bezier(.22,1,.36,1);--pick-tr:var(--pick-time) var(--pick-ease)}
 .rm-picker *{box-sizing:border-box}
 .rm-picker[data-compact=true]{font-size:4cqw;width:62cqw;transition:translate var(--pick-tr)}
 .rm-picker[data-compact=true][data-open=true]{translate:0 -18cqw}
 .rm-picker button{appearance:none;display:flex;align-items:center;justify-content:space-between;gap:.7em;color:inherit;cursor:pointer;font:inherit;text-align:left;padding:.56em .85em;width:100%;border:0;border-radius:.23em;background:transparent}
 .rm-picker button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .rm-picker button[role=combobox]{background:color-mix(in srgb,currentColor 7%,transparent);padding:.78em .9em}
 .rm-picker button:disabled{cursor:default;opacity:.52;box-shadow:none}
 .rm-picker button[role=combobox]:focus-visible{outline:none;background:color-mix(in srgb,currentColor 14%,transparent)}
 .rm-picker button[role=combobox]:focus-visible svg{color:var(--accent-swiss,currentColor);stroke-width:2}
 @media(forced-colors:active){.rm-picker button[role=combobox]:focus-visible{outline:2px solid Highlight}}
 .rm-picker [role=option] span:first-child{white-space:normal;overflow-wrap:anywhere;min-width:0}
 .rm-picker [role=option] span:last-child:not(:first-child),.rm-picker svg{flex:none}
 .rm-picker[data-compact=true] [role=listbox]{max-height:38cqw;overscroll-behavior:contain}
 .rm-picker [role=listbox] {overscroll-behavior:contain}
 .rm-picker svg{width:1em;height:1em;transition:rotate var(--pick-tr)}
 .rm-picker[data-open=true] svg{rotate:180deg}
 .rm-picker [role=listbox]{position:absolute;top:calc(100% + .36em);z-index:10;left:0;right:0;max-height:14em;overflow:auto;padding:.25em;background:var(--pick-bg);color:inherit;border-radius:.35em;box-shadow:0 12px 36px -6px #00000028,0 2px 6px #00000012;opacity:0;transform-origin:top;transform:translateY(-.35em) scaleY(.95);transition:transform calc(var(--pick-time)*.78) var(--pick-ease),opacity calc(var(--pick-time)*.68) ease-out;pointer-events:none}
 .rm-picker[data-open=true] [role=listbox]{opacity:1;transform:none;pointer-events:auto;transition:transform var(--pick-tr),opacity calc(var(--pick-time)*.82) ease-out}
 .rm-picker [role=option]{opacity:0;translate:0 -.35em;transition:opacity calc(var(--pick-time)*.6) ease-out,translate calc(var(--pick-time)*.75) var(--pick-ease),background-color 120ms ease-out}
 .rm-picker[data-open=true] [role=option]:enabled{opacity:1;translate:0 0;transition-delay:calc(var(--row)*var(--pick-time)*.065)}
 .rm-picker [role=option]:disabled{translate:0 0;opacity:.52;background:none}
 .rm-picker [data-active=true]{background:color-mix(in srgb,currentColor 9%,transparent)}
 @media(prefers-reduced-motion:reduce){.rm-picker,.rm-picker *{transition:none!important}}
 `}</style>
      <div
        id={id}
        style={{ fontSize: ".88em", marginBottom: ".55em", opacity: 0.8 }}
      >
        {label}
      </div>
      <button
        type="button"
        role="combobox"
        aria-expanded={visible}
        disabled={locked}
        aria-controls={id + "-list"}
        aria-labelledby={id + " " + id + "-val"}
        aria-activedescendant={visible ? id + "-" + active : undefined}
        onClick={() => {
          point(current);
          show(!visible);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape" && visible) {
            e.preventDefault();
            e.stopPropagation();
            show(false);
            return;
          }
          if (visible && ["Enter", " "].includes(e.key)) {
            e.preventDefault();
            commit(active);
            return;
          }
          if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const up = e.key === "ArrowUp",
              index = enabled.indexOf(visible ? active : current);
            const next =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? enabled.length - 1
                  : index === -1
                    ? up
                      ? enabled.length - 1
                      : 0
                    : (index + (up ? -1 : 1) + enabled.length) % enabled.length;
            point(enabled[next]);
            show(true);
          }
        }}
      >
        <span id={id + "-val"}>{options[current]?.label ?? placeholder}</span>
        <svg viewBox="0 0 18 18" aria-hidden>
          <path
            d="M3 6.5 9 12 15 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </button>
      <div
        role="listbox"
        id={id + "-list"}
        aria-labelledby={id}
        inert={!visible}
        aria-hidden={!visible}
      >
        {options.map((o, i) => (
          <button
            type="button"
            role="option"
            key={o.value}
            id={id + "-" + i}
            tabIndex={-1}
            disabled={o.disabled}
            aria-selected={current === i}
            data-active={active === i}
            style={{ "--row": Math.min(i, 5) } as React.CSSProperties}
            onPointerDown={(e) => {
              if (e.pointerType !== "touch") e.preventDefault();
            }}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse" && !o.disabled) point(i);
            }}
            onClick={() => {
              commit(i);
              box.current
                ?.querySelector<HTMLElement>("[role=combobox]")
                ?.focus({ preventScroll: true });
            }}
          >
            <span>{o.label}</span>
            {i === current && <span aria-hidden>✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
// Example
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
const basic = ["PNG", "JPEG", "WebP", "TIFF"].map((value, i) => ({
  label: value,
  value,
  disabled: i === 3,
}));
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const formats =
    sceneId === "stress"
      ? Array.from({ length: 120 }, (_, i) => ({
          value: String(i),
          label:
            String(i + 1).padStart(3, "0") +
            "  " +
            (lang === "zh"
              ? [
                  "展览画册 · 印刷版",
                  "网页用图 · 双倍分辨率",
                  "保留图层与原始颜色配置的归档副本",
                ][i % 3]
              : [
                  "Print catalogue",
                  "Retina web image",
                  "Layered archive with original color profile",
                ][i % 3]),
          disabled: i % 13 === 3,
        }))
      : basic;
  const [format, setFormat] = useState(formats[0].value);
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        className="rm-field"
        data-study="simple-select"
        data-mono={sceneId === "mono"}
        data-state={formats.findIndex((f) => f.value === format)}
        style={{ display: "grid", placeItems: "center", height: "75cqw" }}
      >
        <Select
          label={
            sceneId === "stress"
              ? lang === "zh"
                ? "导出预设"
                : "Export preset"
              : lang === "zh"
                ? "导出格式"
                : "File format"
          }
          value={format}
          options={formats}
          onChange={setFormat}
          compact
          duration={reducedMotion ? 0 : (params.duration ?? 260) / speedScale}
        />
      </div>
    </div>
  );
}
