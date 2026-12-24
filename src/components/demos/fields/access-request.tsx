"use client";
import React, { useEffect, useRef, useState } from "react";
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const cn = lang === "zh",
    alt = sceneId === "mono";
  const [os, setOs] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setOs(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  useEffect(() => {
    if ([1, 3, 4].includes(n)) {
      const id = setTimeout(() => N(n === 1 ? 2 : n === 3 ? 0 : 5), 650);
      return () => clearTimeout(id);
    }
  }, [n]);
  const busy = [1, 3, 4].includes(n);

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        ref={box}
        className="rm-field"
        data-study="access-request"
        data-folio="type board sky type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <svg
              viewBox="0 0 36 40"
              width="14cqw"
              fill="none"
              stroke={ink}
              strokeWidth="3"
            >
              <rect x="4" y="17" width="28" height="20" rx="3" />
              <path d="M10 17V11A8 8 0 0 1 26 11V17" />
            </svg>
            <b className="rm-h">{t("私密文档", "Private")}</b>
          </div>
          <div aria-live="polite" className="rm-reveal" key={n}>
            {busy
              ? t("等待确认…", "Pending…")
              : n === 5
                ? t("撤回失败，仍待审批", "Withdrawal failed, pending")
                : n
                  ? t("已提交，待审批", "Pending review")
                  : t("需要阅读许可", "Permission required")}
          </div>
          <div className="rm-row">
            <button
              className="rf-action"
              disabled={busy}
              onClick={() => N(n ? 3 : 1)}
            >
              {n ? t("模拟撤回", "Withdraw") : t("模拟申请", "Request")}
            </button>
            {!!n && (
              <button disabled={busy} onClick={() => N(4)}>
                {t("模拟失败", "Fail")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
