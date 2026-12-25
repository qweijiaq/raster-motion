"use client";
import React, { useState } from "react";

export function ElasticDrawerDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  scale = 93,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);

  const scope = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef<HTMLElement | null>(null);
  React.useLayoutEffect(() => {
    const root = scope.current;
    if (!root || root.closest("[inert]")) return;
    if (open) {
      previous.current = root.querySelector(".ed-open");
      root
        .querySelector<HTMLElement>(".ed-close")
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
      className="rm-ed"
      data-craft="elastic-drawer"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ed-ms": `${ms}ms`,
          "--ed-scale": (scale / 100).toFixed(3),
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ed{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ed[data-dark="true"],[data-theme="dark"] .rm-ed{background:#111112;color:#F4F4F5}
        .rm-ed *{box-sizing:border-box}
        .ed-frame{position:relative;width:54cqw;height:58cqw;border-radius:4.2cqw;overflow:hidden;background:#09090B;box-shadow:0 2.6cqw 5.4cqw -1.6cqw rgba(0,0,0,.22)}
        .ed-back{position:absolute;inset:0;background:#FFFFFF;color:#18181B;padding:4.6cqw;display:flex;flex-direction:column;justify-content:space-between;transform-origin:50% 0%;transition:transform var(--ed-ms) var(--settle),border-radius var(--ed-ms) var(--settle),filter var(--ed-ms) ease}
        .rm-ed[data-dark="true"] .ed-back,[data-theme="dark"] .rm-ed .ed-back{background:#1E1E20;color:#F4F4F5}
        .ed-frame[data-open="true"] .ed-back{transform:scale(var(--ed-scale)) translateY(2.2cqw);border-radius:3.2cqw;filter:brightness(.82)}
        .ed-head strong{display:block;font-size:3.6cqw;font-weight:680;letter-spacing:-.02em}
        .ed-head span{display:block;margin-top:1cqw;font-size:2.72cqw;opacity:.52}
        .ed-lines{display:flex;flex-direction:column;gap:1.8cqw;margin:3cqw 0}
        .ed-lines i{height:2cqw;border-radius:99px;background:rgba(128,128,128,.16)}
        .ed-lines i:last-child{width:68%}
        .ed-open{appearance:none;border:0;width:100%;padding:2.6cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.92cqw;font-weight:600;cursor:pointer;transition:transform 140ms var(--settle)}
        .rm-ed[data-dark="true"] .ed-open,[data-theme="dark"] .rm-ed .ed-open{background:#F4F4F5;color:#111112}
        .ed-open:active{transform:scale(.96)}
        .ed-sheet{position:absolute;left:0;right:0;bottom:0;height:66%;background:#FFFFFF;color:#18181B;border-radius:4cqw 4cqw 0 0;padding:2.2cqw 4.4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 -1.8cqw 4cqw rgba(0,0,0,.22);transform:translateY(104%);transition:transform var(--ed-ms) var(--settle)}
        .rm-ed[data-dark="true"] .ed-sheet,[data-theme="dark"] .rm-ed .ed-sheet{background:#27272A;color:#F4F4F5}
        .ed-frame[data-open="true"] .ed-sheet{transform:translateY(0)}
        .ed-handle{width:9cqw;height:.9cqw;border-radius:99px;background:rgba(128,128,128,.35);margin:0 auto}
        .ed-sheet strong{font-size:3.36cqw;font-weight:660}
        .ed-sheet p{margin:1cqw 0 0;font-size:2.76cqw;line-height:1.5;opacity:.62}
        .ed-close{appearance:none;border:0;width:100%;padding:2.4cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.84cqw;font-weight:600;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-ed *{transition:none!important}}
      `}</style>

      <div
        className="ed-frame"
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
                ".ed-sheet button:enabled",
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
        <div inert={open} className="ed-back">
          <div className="ed-head">
            <strong>{lang === "zh" ? "空间抽屉" : "Layered Sheet"}</strong>
            <span>
              {lang === "zh"
                ? "底层视图同步缩退景深"
                : "Background scales into depth"}
            </span>
          </div>
          <div className="ed-lines" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            className="ed-open"
            onClick={() => setOpen(true)}
          >
            {lang === "zh" ? "拉出底部抽屉" : "Open Drawer"}
          </button>
        </div>

        <div
          inert={!open}
          className="ed-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "zh" ? "详情" : "Details"}
          aria-hidden={!open}
        >
          <div className="ed-handle" />
          <div>
            <strong>{lang === "zh" ? "确认参数" : "Sheet Controls"}</strong>
            <p>
              {lang === "zh"
                ? "底层画布缩小并压暗，视觉重心自然落在当前抽屉。"
                : "The backdrop shrinks and dims so focus stays cleanly on the sheet."}
            </p>
          </div>
          <button
            type="button"
            className="ed-close"
            onClick={() => setOpen(false)}
          >
            {lang === "zh" ? "收起" : "Dismiss"}
          </button>
        </div>
      </div>
    </div>
  );
}
