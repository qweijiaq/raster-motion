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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 520) / speedScale;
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";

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
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <button
          aria-expanded={!!n}
          aria-label={n ? t("合上", "Close") : t("翻开", "Open")}
          onClick={() => N(1 - n)}
          style={{
            perspective: "150cqw",
            position: "relative",
            width: "38cqw",
            height: "53cqw",
            background: "#fffdf5",
            color: "#222",
            boxShadow: n
              ? "0 4.2cqw 5.5cqw -1.2cqw #20160770, .3cqw .8cqw 1cqw #20160740,.6cqw 0 #fff, .85cqw 0 #bbb"
              : "0 3cqw 4cqw -1cqw #20160766, .25cqw .6cqw .65cqw #20160745,.6cqw 0 #fff, .85cqw 0 #bbb",
            transform: n ? "translateX(44%) rotate(0deg)" : "rotate(7deg)",
            transition: "transform " + ease + ", box-shadow " + ease,
          }}
        >
          <div
            style={{
              padding: "4cqw",
              height: "100%",
              background: "linear-gradient(90deg,#0002,transparent 12%)",
              filter: n ? "brightness(1)" : "brightness(.72)",
              transition: "filter " + ease,
            }}
          >
            <div className="rm-k">01 / 12</div>
            <div
              style={{ fontSize: "5cqw", marginBlock: "3cqw", fontWeight: 650 }}
            >
              {t("回声", "Echo")}
            </div>
            {t(
              "那天我们从山口出发，沿着河流往北走。",
              "We left the pass and followed the river north.",
            )}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              transform: "rotateY(" + (n ? -168 : 0) + "deg)",
              transition: "transform " + ease,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backfaceVisibility: "hidden",
                background: "#efe9d8",
                color: "#191915",
                padding: "2.6cqw 2cqw 2cqw 3.6cqw",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "1.7cqw",
                  fontWeight: 550,
                }}
              >
                <span>Field Notes</span>
                <span>№ 01</span>
              </div>
              <div
                style={{
                  font: "6.9cqw/1.16 Georgia,serif",
                  letterSpacing: "-.075em",
                  margin: "1.1cqw 0 2.7cqw",
                }}
              >
                Echoes
              </div>
              <img
                alt=""
                draggable={false}
                src="/plates/ridge.jpg"
                style={{
                  width: "100%",
                  height: "30cqw",
                  objectFit: "cover",
                  filter: "grayscale(1) contrast(1.22)",
                  mixBlendMode: "multiply",
                }}
              />
              <div
                style={{
                  fontSize: "1.65cqw",
                  marginTop: "2cqw",
                  letterSpacing: ".04em",
                }}
              >
                The Northern Passage
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg,#0004,transparent 4%,#0002 6%,transparent 8%)",
                }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "linear-gradient(90deg,#fffdf6 80%,#d5d0c7)",
                padding: "5cqw",
                fontSize: "3cqw",
              }}
            >
              Edition 01
              <br /> Zürich
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
