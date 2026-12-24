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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
    "--flow": "cubic-bezier(.2,.65,.24,1)",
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
  type Asset = { url: string; ratio: number };
  type Point = [number, number];
  const samples = React.useMemo<Asset[]>(
    () => [
      { url: "/plates/hills.jpg", ratio: 1.42 },
      { url: "/plates/lake.jpg", ratio: 0.73 },
      { url: "/plates/valley.jpg", ratio: 1.1 },
    ],
    [],
  );
  const [items, setItems] = useState(samples),
    [at, place] = useState<Point>([42, 24]),
    [ghost, preview] = useState<Point | null>(null),
    [count, C] = useState(3);
  const [status, show] = useState<"ready" | "error" | "loading" | "limit">(
    "ready",
  );
  const drag = useRef(false),
    version = useRef(0),
    urls = useRef<string[]>([]);
  function release() {
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
  }
  useEffect(
    () => () => {
      version.current++;
      release();
    },
    [],
  );
  function reset() {
    version.current++;
    release();
    setItems(samples);
    place([42, 24]);
    preview(null);
    C(3);
    show("ready");
    N(0);
  }
  function position(e: React.MouseEvent<HTMLElement>): Point | null {
    const b = e.currentTarget.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width,
      y = (e.clientY - b.top) / b.height;
    return x < 0 || x > 1 || y < 0 || y > 1 ? null : [x * 84, y * 48];
  }
  function put(p: Point) {
    place(p);
    preview(null);
    N((o) => o + 1);
  }
  async function load(files: File[], p: Point | null) {
    preview(null);
    const id = ++version.current;
    if (files.length > 4) {
      show("limit");
      return;
    }
    if (
      !p ||
      !files.length ||
      files.some((f) => !f.type.startsWith("image/"))
    ) {
      show("error");
      return;
    }
    const tmp = files.map((f) => URL.createObjectURL(f));
    show("loading");
    try {
      const next = await Promise.all(
        tmp.map(async (url) => {
          const image = new Image();
          image.src = url;
          await image.decode();
          return {
            url,
            ratio: Math.max(
              0.45,
              Math.min(2.4, image.naturalWidth / image.naturalHeight),
            ),
          };
        }),
      );
      if (id !== version.current) return;
      release();
      urls.current = tmp;
      setItems(next);
      put(p);
      show("ready");
    } catch {
      if (id === version.current) show("error");
    } finally {
      if (urls.current !== tmp) tmp.forEach((url) => URL.revokeObjectURL(url));
    }
  }
  function layout(p: Point, ratios: number[]) {
    const sum = ratios.reduce((a, b) => a + b, 0);
    const height = Math.min(29, (80 - 1.5 * (ratios.length - 1)) / sum);
    const width = sum * height + 1.5 * (ratios.length - 1);
    let left = Math.max(1, Math.min(83 - width, p[0] - width / 2));
    const top = Math.max(1, Math.min(47 - height, p[1] - height / 2));
    return ratios.map((r) => {
      const result = {
        left: left + "cqw",
        top: top + "cqw",
        width: r * height + "cqw",
        height: height + "cqw",
      };
      left += r * height + 1.5;
      return result;
    });
  }
  const sizes = items.map((i) => i.ratio);
  const target = layout(at, sizes);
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
        data-study="asset-landing"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div role="status" style={{ ...row, height: "8cqw" }}>
            <b style={{ fontSize: "4.4cqw" }}>
              {t("样片排布", "Contact sheet")}
            </b>
            <span>
              {status === "error"
                ? t("无法读取图片", "Unreadable image")
                : status === "limit"
                  ? t("最多四张", "Four images max")
                  : status === "loading"
                    ? t("读取中", "Loading")
                    : ghost
                      ? t("松开摆放", "Release to place")
                      : items.length + t(" 张", " prints")}
            </span>
          </div>
          <div
            data-region=""
            tabIndex={0}
            role="group"
            aria-label={t(
              "拖入一至四张图片，方向键移动",
              "Drop up to four images, arrow keys move",
            )}
            style={{
              height: "48cqw",
              position: "relative",
              touchAction: "none",
              cursor: ghost ? "grabbing" : "grab",
              userSelect: "none",
            }}
            onPointerDown={(e) => {
              if (status !== "loading") show("ready");
              if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = true;
              C(items.length);
              preview(position(e));
            }}
            onPointerMove={(e) => {
              if (drag.current) {
                if (!e.buttons) {
                  drag.current = false;
                  preview(null);
                } else preview(position(e));
              }
            }}
            onPointerUp={(e) => {
              if (!drag.current) return;
              drag.current = false;
              const next = position(e);
              if (next) put(next);
              else preview(null);
            }}
            onLostPointerCapture={() => {
              drag.current = false;
              preview(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && ghost) {
                e.preventDefault();
                drag.current = false;
                preview(null);
              }
              if (!e.key.startsWith("Arrow")) return;
              e.preventDefault();
              put([
                Math.max(
                  0,
                  Math.min(
                    84,
                    at[0] +
                      (e.key === "ArrowRight"
                        ? 5
                        : e.key === "ArrowLeft"
                          ? -5
                          : 0),
                  ),
                ),
                Math.max(
                  0,
                  Math.min(
                    48,
                    at[1] +
                      (e.key === "ArrowDown"
                        ? 5
                        : e.key === "ArrowUp"
                          ? -5
                          : 0),
                  ),
                ),
              ]);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "copy";
              const num = e.dataTransfer.items.length || 1;
              C(Math.min(4, num));
              if (num > 4) {
                preview(null);
                show("limit");
                return;
              }
              if (status !== "loading") show("ready");
              preview(position(e));
            }}
            onDragLeave={() => {
              preview(null);
              if (status === "limit") show("ready");
            }}
            onDrop={(e) => {
              e.preventDefault();
              void load(Array.from(e.dataTransfer.files), position(e));
            }}
          >
            {items.map(({ url }, i) => (
              <img
                key={i}
                draggable={false}
                alt={t("图片", "Image ") + (i + 1)}
                src={url}
                style={{
                  position: "absolute",
                  ...target[i],
                  objectFit: "cover",
                  pointerEvents: "none",
                  opacity: ghost ? 0.32 : 1,
                  filter: items === samples ? "grayscale(1)" : "none",
                  transition:
                    "opacity " +
                    curve +
                    ", left " +
                    curve +
                    ", top " +
                    curve +
                    ", width " +
                    curve +
                    ", height " +
                    curve,
                }}
              />
            ))}
            {ghost &&
              layout(
                ghost,
                drag.current ? sizes : Array.from({ length: count }, () => 1),
              ).map((r, i) => (
                <span
                  key={i}
                  style={{
                    ...r,
                    position: "absolute",
                    display: "grid",
                    placeItems: "center",
                    background: ink,
                    color: bg,
                    opacity: 0.86,
                    pointerEvents: "none",
                    fontSize: "5cqw",
                  }}
                >
                  0{i + 1}
                </span>
              ))}
          </div>
          <div style={row}>
            <span>{t("拖入 1–4 张图片", "Drop 1–4 images")}</span>
            <button onClick={reset} style={control}>
              {t("恢复样张", "Reset")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
