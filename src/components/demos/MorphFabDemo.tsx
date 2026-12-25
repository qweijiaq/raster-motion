"use client";
import React, { useState } from "react";

export function MorphFabDemo({
  lang = "zh",
  sceneId = "obsidian",
  duration = 380,
  width = 66,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const light = sceneId === "porcelain";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  const actions =
    lang === "zh"
      ? [
          { id: "note", label: "便签" },
          { id: "scan", label: "扫描" },
          { id: "voice", label: "语音" },
        ]
      : [
          { id: "note", label: "Note" },
          { id: "scan", label: "Scan" },
          { id: "voice", label: "Voice" },
        ];

  const handlePick = (label: string) => {
    setPicked(label);
    setOpen(false);
  };

  const scope = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef<HTMLElement | null>(null);
  React.useLayoutEffect(() => {
    const root = scope.current;
    if (!root || root.closest("[inert]")) return;
    if (open) {
      previous.current = root.querySelector(".mf-trigger");
      root
        .querySelector<HTMLElement>(".mf-act")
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
      className="rm-mf"
      data-craft="morph-fab"
      data-still={reducedMotion}
      data-light={light}
      style={
        { "--mf-ms": `${ms}ms`, "--mf-w": `${width}cqw` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-mf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-mf{background:#111112;color:#F4F4F5}
        .rm-mf *{box-sizing:border-box}
        .mf-shell{position:relative;height:14cqw;border-radius:99px;background:#18181B;color:#FFFFFF;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 2.4cqw 4.8cqw -1.4cqw rgba(0,0,0,.32),0 .5cqw 1.2cqw rgba(0,0,0,.1);transition:width var(--mf-ms) var(--settle),border-radius var(--mf-ms) var(--settle),box-shadow var(--mf-ms) ease}
        .rm-mf[data-light="true"] .mf-shell{background:#FFFFFF;color:#18181B;border:1px solid rgba(0,0,0,.065);box-shadow:0 2.2cqw 4.6cqw -1.6cqw rgba(0,0,0,.16),0 .4cqw 1cqw rgba(0,0,0,.05)}
        .mf-shell[data-open="false"]{width:14cqw}
        .mf-shell[data-open="true"]{width:var(--mf-w)}
        .mf-trigger{appearance:none;border:0;background:transparent;color:inherit;position:absolute;inset:0;width:100%;height:100%;display:grid;place-items:center;cursor:pointer;transition:opacity 180ms ease,transform var(--mf-ms) var(--settle)}
        .mf-shell[data-open="true"] .mf-trigger{opacity:0;pointer-events:none;transform:rotate(45deg) scale(.65)}
        .mf-plus{width:4.4cqw;height:4.4cqw;position:relative}
        .mf-plus::before,.mf-plus::after{content:"";position:absolute;left:50%;top:50%;background:currentColor;border-radius:99px;transform:translate(-50%,-50%)}
        .mf-plus::before{width:100%;height:.45cqw}
        .mf-plus::after{width:.45cqw;height:100%}
        .mf-row{display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 1.8cqw;gap:1cqw;transition:opacity calc(var(--mf-ms) * .75) ease,transform var(--mf-ms) var(--settle)}
        .mf-shell[data-open="false"] .mf-row{opacity:0;pointer-events:none;transform:scale(.88)}
        .mf-shell[data-open="true"] .mf-row{opacity:1;transform:none;transition-delay:60ms}
        .mf-act{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.92cqw;font-weight:580;padding:2.0cqw 3.2cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background-color 160ms ease,transform 140ms ease}
        .mf-act:hover{background:rgba(255,255,255,.12)}
        .rm-mf[data-light="true"] .mf-act:hover{background:rgba(0,0,0,.06)}
        .mf-act:active{transform:scale(.94)}
        .mf-close{appearance:none;border:0;background:rgba(255,255,255,.12);color:inherit;width:8.6cqw;height:8.6cqw;border-radius:50%;flex:none;display:grid;place-items:center;cursor:pointer;transition:background-color 160ms ease,transform 140ms ease}
        .rm-mf[data-light="true"] .mf-close{background:rgba(0,0,0,.06)}
        .mf-close:hover{background:#E0311F;color:#FFFFFF}
        .mf-close:active{transform:scale(.92)}
        .mf-status{font-size:2.8cqw;opacity:.68;letter-spacing:.04em;height:3cqw;display:flex;align-items:center;gap:1.2cqw}
        .mf-dot{width:1.1cqw;height:1.1cqw;border-radius:50%;background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-mf *{transition:none!important}}
      `}</style>

      <div
        className="mf-shell"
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
                ".mf-row button:enabled",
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
        <button
          type="button"
          inert={open}
          className="mf-trigger"
          aria-expanded={open}
          aria-label={lang === "zh" ? "展开快捷工具" : "Expand quick actions"}
          onClick={() => setOpen(true)}
        >
          <span className="mf-plus" aria-hidden />
        </button>

        <div
          inert={!open}
          className="mf-row"
          role="group"
          aria-label={lang === "zh" ? "快捷动作" : "Quick actions"}
        >
          {actions.map((a) => (
            <button
              key={a.id}
              type="button"
              className="mf-act"
              onClick={() => handlePick(a.label)}
            >
              {a.label}
            </button>
          ))}
          <button
            type="button"
            className="mf-close"
            aria-label={lang === "zh" ? "收起" : "Close"}
            onClick={() => setOpen(false)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mf-status" aria-live="polite">
        {picked ? (
          <>
            <i className="mf-dot" />
            <span>
              {lang === "zh" ? `已选择「${picked}」` : `Selected ${picked}`}
            </span>
          </>
        ) : (
          <span>
            {lang === "zh" ? "点击加号展开胶囊" : "Tap plus to morph"}
          </span>
        )}
      </div>
    </div>
  );
}
