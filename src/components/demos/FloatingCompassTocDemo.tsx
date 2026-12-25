"use client";
import React, { useState } from "react";

const SECTIONS = ["INTRO", "GRID", "MOTION", "TYPE", "COLOR", "SPEC", "NOTES"];

export function FloatingCompassTocDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 280,
  spread = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [active, setActive] = useState(2);
  void sceneId;
  const [hover, preview] = useState<number | null>(null);
  const title = (i: number) =>
    cn
      ? ["引言", "网格", "动效", "排版", "色彩", "规范", "附注"][i]
      : SECTIONS[i];
  function key(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const pos: Record<string, number> = {
      ArrowUp: i - 1,
      ArrowDown: i + 1,
      Home: 0,
      End: SECTIONS.length - 1,
    };
    if (!Object.hasOwn(pos, e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.parentElement
      ?.querySelectorAll("button")
      [
        Math.max(0, Math.min(SECTIONS.length - 1, pos[e.key]))
      ].focus({ preventScroll: true });
  }

  return (
    <div
      className="rm-fct"
      data-craft="floating-compass-toc"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--fct-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-fct{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;gap:6cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-fct{background:#111112;color:#F4F4F5}
        .rm-fct *{box-sizing:border-box}
        .fct-rail{display:flex;flex-direction:column;gap:2.6cqw}
        .fct-row{min-height:8cqw;appearance:none;border:0;background:transparent;padding:0;display:flex;align-items:center;gap:2cqw;cursor:pointer;color:inherit}
        .fct-tick{height:.5cqw;border-radius:99px;background:rgba(128,128,128,.35);transition:width var(--fct-ms) var(--settle),background-color 180ms ease}
        .fct-lbl{font-size:2.7cqw;font-weight:650;letter-spacing:.08em;color:var(--sub);transition:color 180ms ease}
        .fct-read{background:#FFFFFF;padding:4cqw 5cqw;border-radius:2.4cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);border:0;min-width:30cqw}
        [data-theme="dark"] .fct-read{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .fct-num{font-size:5.4cqw;font-weight:660;color:#E0311F;letter-spacing:-.04em}
        @media(prefers-reduced-motion:reduce){.rm-fct *{transition:none!important}}
      .fct-rail{gap:0;width:30cqw}.fct-row{height:8cqw;width:100%}.fct-lbl{font-size:3.15cqw;font-weight:600;color:var(--sub)}.rm-fct .fct-read{padding:0;background:none;box-shadow:none}.fct-num{font-size:11cqw;letter-spacing:-.06em}
`}</style>
      <div className="fct-rail">
        {SECTIONS.map((s, i) => {
          const dist = Math.abs(i - (hover ?? active));
          const w = Math.max(3.5, 11 - dist * (spread / 6));
          return (
            <button
              key={s}
              type="button"
              className="fct-row"
              onKeyDown={(e) => key(e, i)}
              onFocus={() => preview(i)}
              onBlur={() => preview(null)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") preview(i);
              }}
              onPointerLeave={() => preview(null)}
              aria-current={i === active ? "location" : undefined}
              onClick={() => setActive(i)}
            >
              <span
                className="fct-tick"
                style={{
                  width: `${w}cqw`,
                  background: i === active ? "var(--signal-ink)" : undefined,
                }}
              />
              <span
                className="fct-lbl"
                style={{
                  color: i === active ? "var(--signal-ink)" : undefined,
                }}
              >
                {title(i)}
              </span>
            </button>
          );
        })}
      </div>
      <div className="fct-read">
        <div className="fct-num wave-step" key={active}>
          0{active + 1}
        </div>
        <div
          style={{ fontSize: "3.15cqw", fontWeight: 680, marginTop: "1cqw" }}
        >
          {title(active)}
        </div>
        <div
          style={{
            fontSize: "2.64cqw",
            color: "var(--sub)",
            marginTop: "1cqw",
          }}
        >
          {cn ? "共 7 节" : "of 7 sections"}
        </div>
      </div>
    </div>
  );
}
