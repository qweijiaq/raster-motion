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
    "--land": "url(/plates/sea.jpg)",
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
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
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, B] = useState(false),
    [time, T] = useState(0),
    [failed, F] = useState(false);
  const lines = cn
    ? [
        "清晨，第一班电车驶过桥头。",
        "河面上，一艘小船慢慢靠岸。",
        "岸边的旧书店开门了。",
      ]
    : [
        "The first tram crosses the bridge at dawn.",
        "A boat slips quietly into port.",
        "The old bookshop opens its doors.",
      ];
  const current =
    time < (cn ? 3.6 : 2.55) ? 0 : time < (cn ? 7.1 : 4.9) ? 1 : 2;
  const track = cn ? "/plates/dawn-zh.mp3" : "/plates/dawn-en.mp3";
  useEffect(() => {
    T(0);
    B(false);
    const a = audio.current!;
    const hide = () => {
      if (document.hidden) a.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) a.pause();
    });
    observer.observe(box.current!);
    document.addEventListener("visibilitychange", hide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
      a.pause();
    };
  }, [track]);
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
        data-study="mini-listen"
        data-folio="photohead"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <audio
            ref={audio}
            src={track}
            preload="none"
            onTimeUpdate={(e) => T(e.currentTarget.currentTime)}
            onPlay={() => B(true)}
            onPause={() => B(false)}
            onEnded={() => {
              T(0);
              if (audio.current) audio.current.currentTime = 0;
            }}
          />
          <div style={{ height: "56cqw", position: "relative" }}>
            <div
              style={{
                fontSize: "6cqw",
                fontWeight: 650,
                opacity: n ? 0 : 1,
                transition: "opacity " + curve,
              }}
            >
              {t("河岸的早晨", "At the river")}
            </div>
            {lines.map((line, i) => (
              <span
                key={line}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  fontSize: cn ? "3.8cqw" : "3.35cqw",
                  fontWeight: i === current ? 600 : 400,
                  opacity: i === current ? 1 : n ? 0 : 0.55,
                  transform: "translateY(" + (n ? 26 : 12 + i * 8) + "cqw)",
                  transition: "transform " + curve + ",opacity " + curve,
                }}
              >
                {line}
              </span>
            ))}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                transform: n ? "translateY(-7cqw)" : "none",
                transition: "transform " + curve,
              }}
            >
              <div
                style={{
                  height: ".8cqw",
                  background: "var(--soft)",
                  marginBottom: "2cqw",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: (100 * time) / (cn ? 9.349 : 7.288) + "%",
                    background: accent,
                    transition: "width " + Math.min(ms, 220) + "ms linear",
                  }}
                />
              </div>
              <div style={row}>
                <button
                  style={{ ...control, fontSize: "4cqw" }}
                  onClick={(e) => {
                    const a = audio.current!;
                    F(false);
                    if (!a.paused) {
                      a.pause();
                      return;
                    }
                    a.muted = !e.isTrusted || !!a.closest("[inert]");
                    a.play().catch(() => F(true));
                  }}
                >
                  {playing ? t("暂停", "Pause") : t("播放", "Play")}
                </button>
                <span>
                  {failed
                    ? t("无法播放", "Unavailable")
                    : "00:0" + Math.floor(time)}
                </span>
                <button
                  aria-expanded={!n}
                  onClick={() => N(1 - n)}
                  style={{ minHeight: "9cqw" }}
                >
                  {n ? t("展开 ↗", "Expand") : t("收起 ↘", "Collapse")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
