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
  type Signal = "L" | "R";
  const sources: Signal[] = ["L", "R"];
  const receivers: Signal[][] = [["R", "L"], ["L"]];
  const [probe, setProbe] = useState<number[] | null>(null);
  const [miss, reject] = useState(false);
  const dragging = useRef(false);
  function match(i: number) {
    const ports = receivers[i] || [];
    return sources.map((s) => ports.indexOf(s));
  }
  function connect(i: number) {
    const ok = match(i).every((p) => p >= 0);
    reject(!ok);
    if (ok) N(i + 1);
  }
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    return [
      ((e.clientX - b.left) * 100) / b.width,
      ((e.clientY - b.top) * 55) / b.height,
    ];
  }
  const near = ([x, y]: number[]) =>
    x >= 66 && x <= 100 && y >= 0 && y <= 55 ? (y < 30 ? 0 : 1) : -1;
  const hover = probe ? near(probe) : -1;
  const invalid = miss || hover === 1;
  const muted = "color-mix(in srgb,currentColor 14%,transparent)";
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
        data-study="port-match"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "1cqw" }}>
            <b style={{ fontSize: "4.5cqw" }}>{t("立体声", "Stereo")}</b>
            <span role="status" style={{ color: invalid ? accent : ink }}>
              {invalid
                ? t("缺少右声道", "Missing R")
                : n
                  ? t("已连接 A", "Linked to A")
                  : probe
                    ? t("松开连接", "Drop to link")
                    : t("拖到 A 或 B", "Drag to A or B")}
            </span>
          </div>
          <svg
            viewBox="0 0 100 55"
            data-region=""
            style={{
              width: "100%",
              display: "block",
              touchAction: "none",
              cursor: probe ? "grabbing" : "grab",
              userSelect: "none",
            }}
            onPointerDown={(e) => {
              const p = point(e);
              if (p[0] > 35) return;
              dragging.current = true;
              reject(false);
              if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
              setProbe(p);
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return;
              if (!e.buttons) {
                dragging.current = false;
                setProbe(null);
                return;
              }
              setProbe(point(e));
            }}
            onPointerUp={(e) => {
              if (!dragging.current) return;
              dragging.current = false;
              const dest = near(point(e));
              if (dest >= 0) connect(dest);
              setProbe(null);
            }}
            onLostPointerCapture={() => {
              dragging.current = false;
              setProbe(null);
            }}
          >
            {sources.map((s, i) => {
              const y = 17 + 21 * i,
                port = hover >= 0 ? match(hover)[i] : -1;
              const [x2, y2] = probe
                ? port >= 0
                  ? [76, hover === 0 ? 9 + port * 12 : 42]
                  : [probe[0], probe[1] + (i ? 4 : -4)]
                : n
                  ? [76, 9 + match(n - 1)[i] * 12]
                  : [44 + i * 8, 24 + i * 13];
              const path = (x: number, z: number) =>
                `M23 ${y} C${23 + (x - 23) * 0.55} ${y} ${23 + (x - 23) * 0.45} ${z} ${x} ${z}`;
              return (
                <g key={s}>
                  {probe && !!n && (
                    <path
                      d={path(76, 9 + match(n - 1)[i] * 12)}
                      fill="none"
                      stroke={muted}
                      strokeWidth="1.8"
                    />
                  )}
                  <path
                    d={path(x2, y2)}
                    fill="none"
                    stroke={i ? ink : accent}
                    strokeWidth="1.9"
                    style={{ transition: probe ? "none" : "d " + curve }}
                  />
                  <circle
                    cx={x2}
                    cy={y2}
                    r="2.3"
                    fill={i ? ink : accent}
                    style={{
                      transition: probe
                        ? "none"
                        : "cx " + curve + ", cy " + curve,
                    }}
                  />
                  <circle cx="22" cy={y} r="4" fill={ink} />
                  <rect
                    x="3"
                    y={y - 7}
                    width="18"
                    height="14"
                    rx="1"
                    fill={i ? ink : accent}
                  />
                  <text
                    x="11"
                    y={y + 2.5}
                    fontSize="7"
                    fill={i ? bg : "#fff"}
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {s}
                  </text>
                </g>
              );
            })}
            {receivers.map((ports, i) => (
              <g key={i}>
                <rect
                  x="76"
                  y={i ? 34 : 2}
                  width="23"
                  height={i ? 16 : 26}
                  rx="1"
                  fill={hover === i ? ink : muted}
                />
                {ports.map((_, j) => (
                  <g key={j}>
                    <circle
                      cx="76"
                      cy={i ? 42 : 9 + j * 12}
                      r="3"
                      fill={bg}
                      stroke={hover === i ? accent : ink}
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
                <text
                  x="92"
                  y={i ? 44.5 : 17.5}
                  fontWeight="bold"
                  fontSize="7"
                  fill={hover === i ? bg : ink}
                >
                  {i ? "B" : "A"}
                </text>
                {ports.map((s, j) => (
                  <text
                    key={s}
                    x="81"
                    y={i ? 44 : 11 + 12 * j}
                    fontSize="5"
                    fill={hover === i ? bg : ink}
                  >
                    {s}
                  </text>
                ))}
              </g>
            ))}
          </svg>
          <div style={row}>
            {["A", "B"].map((s, i) => (
              <button
                key={s}
                style={{ ...control, color: ink }}
                onClick={() => connect(i)}
              >
                {t("接入 ", "Link ")}
                {s}
              </button>
            ))}
            <button
              style={control}
              onClick={() => {
                N(0);
                reject(false);
                setProbe(null);
              }}
            >
              {t("复位", "Reset")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
