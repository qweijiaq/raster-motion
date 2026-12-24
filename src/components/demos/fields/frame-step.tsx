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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 400) / speedScale;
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
    "--flow": "cubic-bezier(.36,.04,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function slideProps(
    label: string,
    value: number,
    min: number,
    max: number,
    set: (i: number) => void,
  ) {
    const move = (e: React.PointerEvent<HTMLElement>) => {
      const b = e.currentTarget.getBoundingClientRect();
      set(
        Math.round(
          min +
            Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) *
              (max - min),
        ),
      );
    };
    return {
      role: "slider",
      tabIndex: 0,
      "aria-label": label,
      "aria-valuenow": value,
      "aria-valuemin": min,
      "aria-valuemax": max,
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);

        move(e);
      },
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        if (
          e.currentTarget.hasPointerCapture(e.pointerId) ||
          (!e.isTrusted &&
            e.buttons === 1 &&
            e.currentTarget.closest("[inert]"))
        )
          move(e);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        const dest: Record<string, number> = {
          ArrowLeft: value - 1,
          ArrowRight: value + 1,
          ArrowUp: value + 1,
          ArrowDown: value - 1,
          Home: min,
          End: max,
        };
        if (e.key in dest) {
          e.preventDefault();
          set(Math.max(min, Math.min(max, dest[e.key])));
        }
      },
    };
  }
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
  const film = useRef<HTMLVideoElement>(null);
  const [ready, readyAt] = useState(-1),
    [still, S] = useState<{ src: string; index: number } | null>(null);
  const frame = n + 7;
  const seek = () => {
    const v = film.current!;
    if (v.readyState >= 1) v.currentTime = (frame + 0.5) / 24;
  };
  useEffect(seek, [frame]);
  const capture = () => {
    const v = film.current!;
    if (v.seeking || ready !== frame) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d")!.drawImage(v, 0, 0);
    S({ src: c.toDataURL(), index: frame });
  };
  const stamp = (i: number) =>
    "00:0" + Math.floor(i / 24) + ":" + String(i % 24).padStart(2, "0");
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
        data-study="frame-step"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, height: "8cqw", marginBottom: "2cqw" }}>
            <b style={{ fontSize: "5cqw", letterSpacing: "-.04em" }}>
              {stamp(frame)}
            </b>
            <span>24 fps</span>
          </div>
          <video
            ref={film}
            preload="auto"
            playsInline
            muted
            disablePictureInPicture
            onLoadedMetadata={seek}
            onSeeked={(e) =>
              readyAt(Math.floor(e.currentTarget.currentTime * 24))
            }
            src="/plates/orbit.mp4"
            aria-label={t("圆形运动短片", "Orbit study")}
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "12/5",
              pointerEvents: "none",
            }}
          />
          <div
            {...slideProps(t("帧", "Frame"), frame, 0, 47, (v) => N(v - 7))}
            style={{
              ...row,
              touchAction: "none",
              height: "7cqw",
              cursor: "ew-resize",
            }}
          >
            {Array.from({ length: 48 }, (_, i) => (
              <span
                key={i}
                style={{
                  width: ".8cqw",
                  height: i === frame ? "5cqw" : i % 6 ? "1.6cqw" : "3cqw",
                  background: i === frame ? accent : ink,
                  opacity: i === frame ? 1 : 0.45,
                  transition: "height " + curve,
                }}
              />
            ))}
          </div>
          <div style={row}>
            <div style={{ ...row, gap: "2cqw" }}>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  style={{
                    fontSize: "5cqw",
                    width: "9cqw",
                    textAlign: "center",
                  }}
                  disabled={frame + d < 0 || frame + d > 47}
                  aria-label={
                    d < 0
                      ? t("上一帧", "Previous frame")
                      : t("下一帧", "Next frame")
                  }
                  onClick={() => N(n + d)}
                >
                  {d < 0 ? "←" : "→"}
                </button>
              ))}
            </div>
            <button
              style={control}
              disabled={ready !== frame}
              onClick={capture}
            >
              {t("截帧", "Capture")}
            </button>
            <button
              style={{
                ...row,
                width: "31cqw",
                height: "8cqw",
                cursor: still ? "pointer" : "default",
                justifyContent: "end",
                gap: "2cqw",
              }}
              tabIndex={still ? 0 : -1}
              aria-disabled={!still}
              aria-label={t("回到截帧", "Return to capture")}
              onClick={() => still && N(still.index - 7)}
            >
              {still ? (
                <>
                  <img
                    style={{ width: "17cqw" }}
                    src={still.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  {String(still.index).padStart(2, "0")}
                </>
              ) : (
                frame + " / 47"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
