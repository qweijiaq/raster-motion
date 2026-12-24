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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.18,.66,.22,1)",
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
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pair, setPair] = useState(["#202020", "#ebeae6"]),
    [partial, partialSet] = useState(false);
  const samples = [
    ["#202020", "#ebeae6"],
    ["#fafafa", "#242424"],
    ["#181818", "#ff7253"],
  ];
  const [custom, showCustom] = useState(false),
    [problem, showProblem] = useState(false);
  const version = useRef(0);
  function reset() {
    version.current++;
    const c = canvas.current!.getContext("2d")!;
    samples.forEach(([fg, paper], i) => {
      c.fillStyle = paper;
      c.fillRect(i * 240, 0, 240, 236);
      c.fillStyle = fg;
      c.font = "bold 144px Helvetica,Arial";
      c.textAlign = "center";
      c.fillText(["Aa", "Rr", "Gg"][i], 120 + i * 240, 162);
    });
    showProblem(false);
    showCustom(false);
    partialSet(false);
    setPair(samples[0]);
    N(0);
  }
  React.useLayoutEffect(() => {
    reset();
    return () => {
      version.current++;
    };
  }, []);
  async function load(file?: File) {
    if (!file?.type.startsWith("image/")) return;
    const request = ++version.current;
    try {
      const bitmap = await createImageBitmap(file);
      try {
        if (version.current !== request || !canvas.current) return;
        const c = canvas.current.getContext("2d")!;
        const k = Math.min(720 / bitmap.width, 236 / bitmap.height);
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 720, 236);
        c.drawImage(
          bitmap,
          (720 - k * bitmap.width) / 2,
          (236 - k * bitmap.height) / 2,
          k * bitmap.width,
          k * bitmap.height,
        );
        showProblem(false);
        showCustom(true);
        partialSet(false);
        N(-1);
      } finally {
        bitmap.close();
      }
    } catch {
      if (request === version.current) showProblem(true);
    }
  }
  function sample(x: number, y: number, whole = false) {
    const c = canvas.current!.getContext("2d")!;
    const id = Math.floor(x / 240);
    const left = custom ? 0 : id * 240;
    const w = whole ? 240 : 48,
      h = whole ? 236 : 48;
    const pixels = c.getImageData(
      whole
        ? left
        : Math.max(left, Math.min(left + (custom ? 720 : 240) - w, x - w / 2)),
      whole ? 0 : Math.max(0, Math.min(236 - h, y - h / 2)),
      w,
      h,
    ).data;
    const bins = new Map<string, number>();
    for (let i = 0; i < pixels.length; i += 4) {
      const color =
        "#" +
        ((1 << 24) + (pixels[i] << 16) + (pixels[i + 1] << 8) + pixels[i + 2])
          .toString(16)
          .slice(1);
      bins.set(color, (bins.get(color) ?? 0) + 1);
    }
    const sorted = Array.from(bins).sort((a, b) => b[1] - a[1]);
    const hex = custom ? sorted[0][0] : samples[id][1];
    function light(color: string) {
      const [r, g, b] = [1, 3, 5]
        .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    const fg = sorted.find(([color, count]) => {
      const a = light(color),
        b = light(hex);
      return (
        count >= 5 && (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
      );
    })?.[0];
    partialSet(!fg);
    if (fg) {
      setPair([fg, hex]);
      N(id);
    }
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
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
        }}
        onDrop={(e) => {
          e.preventDefault();
          void load(e.dataTransfer.files[0]);
        }}
        onPaste={(e) => {
          const file = e.clipboardData.files[0];
          if (file?.type.startsWith("image/")) {
            e.preventDefault();
            void load(file);
          }
        }}
        ref={box}
        className="rm-field"
        data-study="ink-sample"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ width: "100%", position: "relative" }}>
            <canvas
              ref={canvas}
              width={720}
              height={236}
              aria-hidden="true"
              style={{ display: "block", width: "100%" }}
            />
            {samples.map((_, i) => (
              <button
                key={i}
                aria-label={
                  (custom
                    ? t("取色区域", "Region ")
                    : t("提取样张", "Sample ")) +
                  (i + 1)
                }
                aria-pressed={n === i}
                style={{
                  position: "absolute",
                  width: "33.333%",
                  left: (i * 100) / 3 + "%",
                  height: "100%",
                  top: 0,
                  cursor: "crosshair",
                }}
                onClick={(e) => {
                  const r = canvas.current!.getBoundingClientRect();
                  sample(
                    e.detail
                      ? Math.min(
                          719,
                          Math.max(
                            0,
                            Math.floor(((e.clientX - r.left) / r.width) * 720),
                          ),
                        )
                      : i * 240 + [75, 70, 70][i],
                    e.detail
                      ? Math.floor(((e.clientY - r.top) / r.height) * 236)
                      : 106,
                    !e.detail && !custom,
                  );
                }}
              />
            ))}
          </div>
          <div style={{ ...row, margin: "2.5cqw 0", fontSize: "3cqw" }}>
            <b>
              {partial
                ? t("请点字迹", "Tap a letter")
                : t("文字 / 纸色", "Ink / paper")}
            </b>
            <span>{pair.join("　").toUpperCase()}</span>
          </div>
          <div
            aria-live="polite"
            style={{
              fontSize: "7cqw",
              padding: "3cqw",
              fontWeight: 600,
              letterSpacing: "-.045em",
              background: pair[1],
              color: pair[0],
              transition: "color " + curve + ", background-color " + curve,
            }}
          >
            {t("纸上的光", "Light on paper")}
          </div>
          <div style={{ ...row, fontSize: "2.9cqw", minHeight: "7cqw" }}>
            <span role="status">
              {problem
                ? t("图片无法读取", "Cannot open image")
                : custom
                  ? t("点选截图中的文字", "Tap text in the image")
                  : t(
                      "点选样张，也可拖入或粘贴截图",
                      "Pick text, drop or paste a screenshot",
                    )}
            </span>
            {custom && (
              <button style={control} onClick={reset}>
                {t("恢复样张", "Reset")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
