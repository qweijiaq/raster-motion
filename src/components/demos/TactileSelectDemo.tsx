"use client";
import React, { useState } from "react";

export function TactileSelectDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  stagger = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const options =
    lang === "zh"
      ? [
          { id: "zurich", label: "苏黎世", meta: "UTC+1" },
          { id: "basel", label: "巴塞尔", meta: "UTC+1" },
          { id: "tokyo", label: "东京", meta: "UTC+9" },
          { id: "newyork", label: "纽约", meta: "UTC-5" },
        ]
      : [
          { id: "zurich", label: "Zurich", meta: "UTC+1" },
          { id: "basel", label: "Basel", meta: "UTC+1" },
          { id: "tokyo", label: "Tokyo", meta: "UTC+9" },
          { id: "newyork", label: "New York", meta: "UTC-5" },
        ];

  const [open, setOpen] = useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const group = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  React.useEffect(() => {
    if (!open || group.current?.closest("[inert]")) return;
    function dismiss(e: PointerEvent) {
      if (!group.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const [selected, setSelected] = useState(0);
  const [hoverIdx, setHoverIdx] = useState(0);

  const activeIdx = open ? hoverIdx : selected;

  return (
    <div
      className="rm-tsel"
      data-craft="tactile-select"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ts-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-tsel{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-tsel[data-dark="true"],[data-theme="dark"] .rm-tsel{background:#111112;color:#F4F4F5}
        .rm-tsel *{box-sizing:border-box}
        .tsel-wrap[data-open="false"]{translate:0 18.9cqw}.tsel-wrap{transition:translate var(--ts-ms) var(--settle);position:relative;width:48cqw;display:flex;flex-direction:column;gap:1.8cqw}
        .tsel-trigger{appearance:none;width:100%;height:10.4cqw;border-radius:2.6cqw;padding:0 3.2cqw;background:#FFFFFF;color:inherit;font:inherit;display:flex;align-items:center;justify-content:space-between;cursor:pointer;box-shadow:0 1.4cqw 3.2cqw -1.2cqw rgba(0,0,0,.1),0 .3cqw .8cqw rgba(0,0,0,.04);transition:transform 160ms var(--settle),box-shadow var(--ts-ms) ease}
        .rm-tsel[data-dark="true"] .tsel-trigger,[data-theme="dark"] .rm-tsel .tsel-trigger{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 1.6cqw 3.6cqw -1.2cqw rgba(0,0,0,.55)}
        .tsel-trigger:active{transform:scale(.98)}
        .tsel-val{display:flex;align-items:baseline;gap:1.8cqw;font-size:3.21cqw;font-weight:620}
        .tsel-val small{font-size:2.6cqw;opacity:.45;font-weight:540}
        .tsel-chev{transition:transform var(--ts-ms) var(--settle);opacity:.5}
        .tsel-wrap[data-open="true"] .tsel-chev{transform:rotate(180deg);opacity:.9}
        .tsel-menu{position:relative;padding:1.2cqw;border-radius:3cqw;background:#FFFFFF;box-shadow:0 2.6cqw 5.2cqw -1.6cqw rgba(0,0,0,.14),0 .4cqw 1.2cqw rgba(0,0,0,.04);transform-origin:50% 0%;transition:transform var(--ts-ms) var(--settle),opacity calc(var(--ts-ms) * .75) ease}
        .rm-tsel[data-dark="true"] .tsel-menu,[data-theme="dark"] .rm-tsel .tsel-menu{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.8cqw 5.6cqw -1.6cqw rgba(0,0,0,.65)}
        .tsel-wrap[data-open="false"] .tsel-menu{opacity:0;transform:translateY(-1.8cqw) scale(.96);pointer-events:none}
        .tsel-list{position:relative;display:flex;flex-direction:column}
        .tsel-pill{position:absolute;left:0;right:0;top:0;height:8.4cqw;border-radius:1.9cqw;background:rgba(24,24,27,.06);pointer-events:none;transition:transform calc(var(--ts-ms) * .85) var(--settle)}
        .rm-tsel[data-dark="true"] .tsel-pill,[data-theme="dark"] .rm-tsel .tsel-pill{background:rgba(255,255,255,.09)}
        .tsel-opt{appearance:none;border:0;background:transparent;color:inherit;font:inherit;position:relative;z-index:1;height:8.4cqw;padding:0 2.4cqw;border-radius:1.9cqw;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:3cqw;font-weight:560;transition:opacity var(--ts-ms) ease,transform var(--ts-ms) var(--settle)}
        .tsel-wrap[data-open="false"] .tsel-opt{opacity:0;transform:translateY(-1cqw)}
        .tsel-opt-l{display:flex;align-items:center;gap:1.6cqw}
        .tsel-check{width:2.6cqw;height:2.6cqw;display:grid;place-items:center;color:#E0311F}
        .tsel-opt small{font-size:2.52cqw;opacity:.45;font-weight:520}
        @media(prefers-reduced-motion:reduce){.rm-tsel *{transition:none!important}}
      `}</style>

      <div
        ref={group}
        className="tsel-wrap"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        data-open={open}
      >
        <button
          type="button"
          className="tsel-trigger"
          ref={trigger}
          role="combobox"
          aria-controls={id}
          aria-activedescendant={open ? id + "-" + hoverIdx : undefined}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape" && open) {
              e.stopPropagation();
              e.preventDefault();
              setOpen(false);
              return;
            }
            if (open && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setSelected(hoverIdx);
              setOpen(false);
              return;
            }
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
              e.preventDefault();
              const n = options.length;
              setHoverIdx(
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? n - 1
                    : !open
                      ? selected
                      : (hoverIdx + (e.key === "ArrowDown" ? 1 : n - 1)) % n,
              );
              setOpen(true);
            }
          }}
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => {
            setHoverIdx(selected);
            setOpen((v) => !v);
          }}
        >
          <span className="tsel-val">
            {options[selected].label}
            <small>{options[selected].meta}</small>
          </span>
          <svg
            className="tsel-chev"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>

        <div
          className="tsel-menu"
          inert={!open}
          id={id}
          role="listbox"
          aria-label={lang === "zh" ? "选择城市" : "Select city"}
        >
          <div className="tsel-list">
            <div
              className="tsel-pill"
              style={{
                transform: `translateY(${(activeIdx * 8.4).toFixed(2)}cqw)`,
              }}
              aria-hidden
            />
            {options.map((opt, i) => (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={i === selected}
                className="tsel-opt"
                id={id + "-" + i}
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
                onPointerEnter={() => setHoverIdx(i)}
                onFocus={() => setHoverIdx(i)}
                onClick={() => {
                  setSelected(i);
                  if (!group.current?.closest("[inert]"))
                    trigger.current?.focus({ preventScroll: true });
                  setOpen(false);
                }}
              >
                <span className="tsel-opt-l">
                  <span className="tsel-check" aria-hidden>
                    {i === selected ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 7.5l3 3 6-6.5" />
                      </svg>
                    ) : null}
                  </span>
                  {opt.label}
                </span>
                <small>{opt.meta}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
