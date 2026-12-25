"use client";
import React, { useState } from "react";

export function FloatingConfirmDemo({
  lang = "zh",
  sceneId = "archive",
  duration = 360,
  blur = 6,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const danger = sceneId === "danger";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  const scope = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef<HTMLElement | null>(null);
  React.useLayoutEffect(() => {
    const root = scope.current;
    if (!root || root.closest("[inert]")) return;
    if (open) {
      previous.current = root.querySelector(".fc2-trigger");
      root
        .querySelector<HTMLElement>(".fc2-cancel")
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
      className="rm-fc2"
      data-craft="floating-confirm"
      data-still={reducedMotion}
      data-danger={danger}
      style={
        {
          "--fc2-ms": `${ms}ms`,
          "--fc2-blur": `${blur}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-fc2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-fc2{background:#111112;color:#F4F4F5}
        .rm-fc2 *{box-sizing:border-box}
        .fc2-frame{position:relative;width:68cqw;height:48cqw;border-radius:3.8cqw;overflow:hidden;background:#FFFFFF;box-shadow:var(--lift-shadow);display:grid;place-items:center}
        [data-theme="dark"] .fc2-frame{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .fc2-base{width:100%;height:100%;padding:5cqw;display:flex;flex-direction:column;justify-content:space-between;transition:transform var(--fc2-ms) var(--settle)}
        .fc2-frame[data-open="true"] .fc2-base{transform:scale(.955)}
        .fc2-top{display:flex;align-items:center;justify-content:space-between}
        .fc2-tag{font-size:2.52cqw;font-weight:620;padding:.55cqw 1.6cqw;border-radius:99px;background:rgba(128,128,128,.12);letter-spacing:.04em}
        .fc2-tag[data-done="true"]{background:#E0311F;color:#FFFFFF}
        .fc2-title strong{display:block;font-size:4cqw;font-weight:680;letter-spacing:-.02em}
        .fc2-title span{display:block;margin-top:.8cqw;font-size:2.72cqw;opacity:.52}
        .fc2-actions{display:flex;align-items:center;gap:1.6cqw}
        .fc2-trigger{appearance:none;border:0;padding:1.8cqw 3.4cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.84cqw;font-weight:600;cursor:pointer;transition:transform 140ms var(--settle),opacity 160ms ease}
        [data-theme="dark"] .fc2-trigger{background:#F4F4F5;color:#111112}
        .rm-fc2[data-danger="true"] .fc2-trigger{background:#E0311F;color:#FFFFFF}
        .fc2-trigger:active{transform:scale(.95)}
        .fc2-undo{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.76cqw;font-weight:560;opacity:.56;cursor:pointer;padding:1.48cqw 1.8cqw}
        .fc2-undo:hover{opacity:1}
        .fc2-backdrop{position:absolute;inset:0;background:rgba(24,24,27,.18);backdrop-filter:blur(var(--fc2-blur));-webkit-backdrop-filter:blur(var(--fc2-blur));display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity calc(var(--fc2-ms) * .85) ease}
        .fc2-frame[data-open="true"] .fc2-backdrop{opacity:1;pointer-events:auto}
        .fc2-dialog{width:46cqw;background:#FFFFFF;color:#18181B;border-radius:3.2cqw;padding:4cqw;box-shadow:0 2.8cqw 5.6cqw -1.2cqw rgba(0,0,0,.28);transform:translateY(2.8cqw) scale(.94);transition:transform var(--fc2-ms) var(--settle)}
        [data-theme="dark"] .fc2-dialog{background:#27272A;color:#F4F4F5;border-color:rgba(255,255,255,.1)}
        .fc2-frame[data-open="true"] .fc2-dialog{transform:none}
        .fc2-dialog strong{display:block;font-size:3.36cqw;font-weight:660}
        .fc2-dialog p{margin:1.2cqw 0 3.2cqw;font-size:2.72cqw;line-height:1.5;opacity:.6}
        .fc2-drow{display:flex;justify-content:flex-end;gap:1.4cqw}
        .fc2-cancel,.fc2-ok{appearance:none;border:0;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .fc2-cancel{background:rgba(128,128,128,.12);color:inherit}
        .fc2-ok{background:#18181B;color:#FFFFFF}
        .rm-fc2[data-danger="true"] .fc2-ok{background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-fc2 *{transition:none!important}}
      `}</style>

      <div
        className="fc2-frame"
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
                ".fc2-backdrop button:enabled",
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
        <div inert={open} className="fc2-base">
          <div className="fc2-top">
            <span className="fc2-tag" data-done={done}>
              {done
                ? danger
                  ? lang === "zh"
                    ? "已删除"
                    : "DELETED"
                  : lang === "zh"
                    ? "已归档"
                    : "ARCHIVED"
                : lang === "zh"
                  ? "草稿 · 04"
                  : "DRAFT · 04"}
            </span>
          </div>
          <div className="fc2-title">
            <strong>
              {lang === "zh" ? "2026 年度目录" : "2026 Catalogue"}
            </strong>
            <span>
              {lang === "zh"
                ? "点击按钮触发毛玻璃弹窗"
                : "Open frosted confirmation sheet"}
            </span>
          </div>
          <div className="fc2-actions">
            {!done ? (
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                className="fc2-trigger"
                onClick={() => setOpen(true)}
              >
                {danger
                  ? lang === "zh"
                    ? "删除目录"
                    : "Delete"
                  : lang === "zh"
                    ? "归档目录"
                    : "Archive"}
              </button>
            ) : (
              <button
                type="button"
                className="fc2-undo"
                onClick={() => setDone(false)}
              >
                {lang === "zh" ? "撤销恢复" : "Undo"}
              </button>
            )}
          </div>
        </div>

        <div
          inert={!open}
          className="fc2-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          aria-hidden={!open}
        >
          <div
            className="fc2-dialog"
            role="alertdialog"
            aria-label={
              danger
                ? lang === "zh"
                  ? "删除确认"
                  : "Confirm deletion"
                : lang === "zh"
                  ? "归档确认"
                  : "Confirm archive"
            }
            aria-modal="true"
          >
            <strong>
              {danger
                ? lang === "zh"
                  ? "确认删除此目录？"
                  : "Delete this catalogue?"
                : lang === "zh"
                  ? "归档此目录？"
                  : "Archive this catalogue?"}
            </strong>
            <p>
              {lang === "zh"
                ? "确认后背景平滑落定，并保留随时撤销恢复入口。"
                : "The backdrop settles softly with an inline undo action."}
            </p>
            <div className="fc2-drow">
              <button
                type="button"
                className="fc2-cancel"
                onClick={() => setOpen(false)}
              >
                {lang === "zh" ? "取消" : "Cancel"}
              </button>
              <button
                type="button"
                className="fc2-ok"
                onClick={() => {
                  setOpen(false);
                  setDone(true);
                }}
              >
                {danger
                  ? lang === "zh"
                    ? "删除"
                    : "Delete"
                  : lang === "zh"
                    ? "确认"
                    : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
