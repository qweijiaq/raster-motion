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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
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
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const [high, filter] = useState(true),
    [busy, wait] = useState(-1),
    [fail, F] = useState(false),
    [error, E] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  const pending = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(pending.current), []);
  const items = cn
    ? ["定位偏移", "音频中断", "图片模糊"]
    : ["Location drift", "Audio cuts out", "Blurred image"];
  const visible = (i: number) => !high || !(n & (1 << i));
  const count = items.filter((_, i) => !(n & (1 << i))).length;
  function update(i: number, el: HTMLButtonElement) {
    if (busy >= 0) return;
    E(-1);
    wait(i);
    pending.current = window.setTimeout(() => {
      wait(-1);
      if (fail) {
        F(false);
        E(i);
        return;
      }
      if (high && el === document.activeElement)
        trigger.current?.focus({ preventScroll: true });
      N((old) => old ^ (1 << i));
    }, 260);
  }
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
        data-study="priority-exit"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <div style={{ ...row, gap: "4cqw" }}>
              <button
                ref={trigger}
                aria-pressed={high}
                style={{
                  fontWeight: 600,
                  fontSize: "4.4cqw",
                  color: high ? accent : ink,
                }}
                onClick={() => filter(true)}
              >
                {t("紧急 ", "Urgent ")}
                {count}
              </button>
              <button
                aria-pressed={!high}
                style={{ ...control, color: !high ? accent : ink }}
                onClick={() => filter(false)}
              >
                {t("全部", "All")}
              </button>
            </div>
            <button
              style={{ minHeight: "8cqw" }}
              disabled={busy !== -1}
              onClick={() => {
                N(0);
                E(-1);
                F(false);
                filter(true);
              }}
            >
              {t("重置", "Reset")}
            </button>
          </div>
          <div
            style={{ height: "41cqw", position: "relative", marginTop: "4cqw" }}
          >
            {items.map((s, i) => {
              const rank = items
                .slice(0, i)
                .filter((_, j) => visible(j)).length;
              const low = !!(n & (1 << i));
              return (
                <div
                  key={i}
                  inert={!visible(i)}
                  style={{
                    ...row,
                    position: "absolute",
                    top: 0,
                    width: "100%",
                    height: "12cqw",
                    opacity: busy === i ? 0.58 : visible(i) ? 1 : 0,
                    transform: `translate(${visible(i) ? 0 : 9}cqw,${rank * 13}cqw) scale(${visible(i) ? 1 : 0.97})`,
                    transition:
                      "opacity " +
                      ms * 0.5 +
                      "ms ease-out, transform " +
                      curve,
                  }}
                >
                  <span style={{ fontSize: "4cqw" }}>{s}</span>
                  <button
                    aria-disabled={busy >= 0}
                    disabled={busy >= 0 && busy !== i}
                    onClick={(e) => update(i, e.currentTarget)}
                    style={{
                      minHeight: "8cqw",
                      padding: "0 2cqw",
                      color: i === error ? accent : ink,
                    }}
                  >
                    {busy === i
                      ? t("保存中…", "Saving…")
                      : error === i
                        ? t("重试", "Retry")
                        : low
                          ? t("↑ 升级", "Raise")
                          : t("↓ 降级", "Lower")}
                  </button>
                </div>
              );
            })}
            {high && !count && (
              <button
                style={{ ...control, marginTop: "10cqw" }}
                onClick={() => filter(false)}
              >
                {t("已清空，查看全部 →", "Clear · Show all →")}
              </button>
            )}
          </div>
          <div style={row}>
            <button
              aria-pressed={fail}
              style={{ color: fail ? accent : ink, minHeight: "8cqw" }}
              disabled={busy !== -1}
              onClick={() => {
                F(!fail);
                E(-1);
              }}
            >
              {fail
                ? t("取消模拟", "Cancel failure")
                : t("模拟失败", "Fail next save")}
            </button>
            <span role="status">
              {error !== -1
                ? t("未保存，原项保留", "Not saved")
                : fail
                  ? t("下次保存失败", "Next save fails")
                  : busy !== -1
                    ? t("正在更新", "Updating")
                    : t("本地演示", "Local demo")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
