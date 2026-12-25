"use client";
import React, { useState } from "react";
import { useAfter } from "./wave-input";
export function CopyCodeMorphDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  scale = 118,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const sample = "transition: opacity 240ms ease;";
  const [status, set] = useState("idle");
  const after = useAfter();
  const code = React.useRef<HTMLElement>(null);
  const attempt = React.useRef(0);
  async function copy(e: React.MouseEvent<HTMLButtonElement>) {
    const id = ++attempt.current;
    const real =
      e.isTrusted && !e.currentTarget.closest(".guide-preview,[inert]");
    const finish = (state: string) => {
      if (id !== attempt.current) return;
      set(state);
      after(() => {
        if (id === attempt.current) set("idle");
      }, 1900);
    };
    if (!real) {
      finish("preview");
      return;
    }
    try {
      await navigator.clipboard.writeText(sample);
      finish("done");
    } catch {
      if (id !== attempt.current) return;
      if (code.current) {
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.selectAllChildren(code.current);
      }
      finish("denied");
    }
  }
  const success = status === "done" || status === "preview";
  return (
    <div
      data-craft="copy-code-morph"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.copysample{font:3.45cqw/1.4 ui-monospace,monospace;user-select:text;-webkit-user-select:text;color:var(--ink)}.copyshape{min-width:32cqw;display:flex;align-items:center;justify-content:center;gap:2cqw}.copyshape g,.copyshape path{transition:opacity .12s,stroke-dashoffset var(--tempo) var(--settle)}.copyshape:active svg{scale:var(--peak)}`}</style>

      <code className="copysample" ref={code}>
        {sample}
      </code>
      <button
        type="button"
        className="wave-key primary copyshape"
        onClick={copy}
        style={{ "--peak": scale / 100 } as React.CSSProperties}
      >
        <svg
          viewBox="0 0 24 24"
          height="4cqw"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <g opacity={success ? 0 : 1}>
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M15 5V3H4V15H5" />
          </g>
          <path
            d="M4 12l5 5 11-11"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={success ? 0 : 1}
          />
        </svg>
        <span aria-live="polite" key={status} className="wave-step">
          {status === "denied"
            ? cn
              ? "请手动复制"
              : "Copy manually"
            : status === "preview"
              ? cn
                ? "复制预览"
                : "Preview"
              : success
                ? cn
                  ? "已复制"
                  : "Copied"
                : cn
                  ? "复制代码"
                  : "Copy code"}
        </span>
      </button>
    </div>
  );
}
