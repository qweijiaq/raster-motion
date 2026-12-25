"use client";
import React, { useState } from "react";

export function SideRailSheetDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  stagger = 32,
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
    : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const chapters =
    lang === "zh"
      ? ["01 · 概览", "02 · 网格", "03 · 动效", "04 · 导出"]
      : ["01 · Overview", "02 · Grid", "03 · Motion", "04 · Export"];

  const [chapter, select] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const scope = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef<HTMLElement | null>(null);
  React.useLayoutEffect(() => {
    const root = scope.current;
    if (!root || root.closest("[inert]")) return;
    if (open) {
      previous.current = root.querySelector(".srs-menu");
      root
        .querySelector<HTMLElement>(".srs-item")
        ?.focus({ preventScroll: true });
    } else if (previous.current) {
      const target = previous.current;
      previous.current = null;
      (target.isConnected
        ? target
        : root.querySelector<HTMLElement>("button:not([disabled])")
      )?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <div
      className="rm-srs"
      data-craft="side-rail-sheet"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--srs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-srs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-srs[data-dark="true"],[data-theme="dark"] .rm-srs{background:#111112;color:#F4F4F5}
        .rm-srs *{box-sizing:border-box}
        .srs-win{position:relative;width:68cqw;height:48cqw;border-radius:3.6cqw;overflow:hidden;background:#FFFFFF;box-shadow:var(--lift-shadow);padding:4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .rm-srs[data-dark="true"] .srs-win,[data-theme="dark"] .rm-srs .srs-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .srs-top{display:flex;justify-content:space-between;align-items:center}
        .srs-top strong{font-size:3.36cqw;font-weight:660}
        .srs-menu{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .srs-body{display:flex;flex-direction:column;gap:1.6cqw}
        .srs-body i{height:2.1cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .srs-body i:first-child{width:55%;background:rgba(128,128,128,.22)}
        .srs-body i:last-child{width:78%}
        .srs-dim{position:absolute;inset:0;background:rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity calc(var(--srs-ms) * .85) ease}
        .srs-win[data-open="true"] .srs-dim{opacity:1;pointer-events:auto}
        .srs-drawer{position:absolute;top:0;right:0;bottom:0;width:44%;background:#FFFFFF;border-left:1px solid rgba(0,0,0,.06);padding:3.8cqw 3.4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:-1.8cqw 0 4cqw rgba(0,0,0,.14);transform:translateX(104%);transition:transform var(--srs-ms) var(--settle)}
        .rm-srs[data-dark="true"] .srs-drawer,[data-theme="dark"] .rm-srs .srs-drawer{background:#27272A;border-left-color:rgba(255,255,255,.08)}
        .srs-win[data-open="true"] .srs-drawer{transform:none}
        .srs-list{display:flex;flex-direction:column;gap:1.6cqw}
        .srs-item{cursor:pointer;border:0;background:transparent;display:block;width:100%;text-align:left;font:inherit;color:inherit;font-size:2.92cqw;font-weight:580;padding:1cqw 0;border-bottom:1px solid rgba(128,128,128,.1);transition:opacity var(--srs-ms) ease,transform var(--srs-ms) var(--settle)}
        .srs-win[data-open="false"] .srs-item{cursor:pointer;border:0;background:transparent;display:block;width:100%;text-align:left;font:inherit;color:inherit;opacity:0;transform:translateX(2.4cqw)}
        .srs-close{appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.64cqw;font-weight:600;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-srs *{transition:none!important}}
      `}</style>

      <div
        className="srs-win"
        ref={scope}
        onKeyDown={(e) => {
          if (!open || e.nativeEvent.isComposing) return;
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            setOpen(false);
          }
          if (e.key === "Tab") {
            const nodes = Array.from(
              e.currentTarget.querySelectorAll<HTMLButtonElement>(
                ".srs-drawer button:enabled",
              ),
            );
            if (!nodes.length) return;
            e.preventDefault();
            nodes[
              (nodes.indexOf(document.activeElement as HTMLButtonElement) +
                (e.shiftKey ? -1 : 1) +
                nodes.length) %
                nodes.length
            ].focus({ preventScroll: true });
          }
        }}
        data-open={open}
      >
        <div inert={open} className="srs-top">
          <strong>
            {chapter !== null
              ? chapters[chapter]
              : lang === "zh"
                ? "设计手册"
                : "Handbook"}
          </strong>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            className="srs-menu"
            onClick={() => setOpen(true)}
          >
            {lang === "zh" ? "目录" : "Index"}
          </button>
        </div>

        <div className="srs-body" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="srs-dim" onClick={() => setOpen(false)} aria-hidden />

        <aside
          inert={!open}
          className="srs-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "zh" ? "章节目录" : "Contents"}
          aria-hidden={!open}
        >
          <div className="srs-list">
            {chapters.map((c, i) => (
              <button
                type="button"
                aria-current={chapter === i ? "location" : undefined}
                onClick={() => {
                  select(i);
                  setOpen(false);
                }}
                key={c}
                className="srs-item"
                style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="srs-close"
            onClick={() => setOpen(false)}
          >
            {lang === "zh" ? "收起" : "Close"}
          </button>
        </aside>
      </div>
    </div>
  );
}
