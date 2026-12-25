"use client";
import React, { useState } from "react";

const ALL_TAGS = [
  { id: "grid", zh: "网格", en: "Grid" },
  { id: "motion", zh: "动效", en: "Motion" },
  { id: "type", zh: "排版", en: "Type" },
  { id: "color", zh: "色彩", en: "Color" },
  { id: "depth", zh: "景深", en: "Depth" },
  { id: "sound", zh: "声效", en: "Sound" },
];

export function TagComposerChipsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 280,
  stagger = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [picked, setPicked] = useState<string[]>([
    "grid",
    "motion",
    "type",
    "color",
  ]);
  const [expanded, setExpanded] = useState(false);
  void sceneId;
  const group = React.useRef<HTMLDivElement>(null);
  const focus = React.useRef<number | null>(null);
  React.useLayoutEffect(() => {
    if (focus.current === null) return;
    const chips =
      group.current?.querySelectorAll<HTMLButtonElement>(".tcc-chip");
    const next =
      chips?.[Math.min(chips.length - 1, focus.current)] ??
      group.current?.querySelector<HTMLButtonElement>(".tcc-add");
    next?.focus({ preventScroll: true });
    focus.current = null;
  }, [picked]);

  function toggle(id: string) {
    if (picked.length <= 4 && picked.includes(id)) setExpanded(false);
    setPicked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  const visible = expanded ? picked : picked.slice(0, 3);
  const rest = picked.length - visible.length;

  return (
    <div
      ref={group}
      className="rm-tcc"
      data-craft="tag-composer-chips"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--tcc-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-tcc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-tcc{background:#111112;color:#F4F4F5}
        .rm-tcc *{box-sizing:border-box}
        .tcc-box{width:70cqw;background:#FFFFFF;border-radius:2.4cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);padding:3.4cqw;display:flex;flex-wrap:wrap;gap:1.4cqw;align-items:center;min-height:14cqw}
        [data-theme="dark"] .tcc-box{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .tcc-chip{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:620;padding:.9cqw 2.2cqw;border-radius:2.35cqw;cursor:pointer;transition:transform var(--tcc-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .tcc-chip{background:#F4F4F5;color:#18181B}
        .tcc-chip.more{background:#E0311F;color:#FFFFFF}
        .tcc-pool{display:flex;flex-wrap:wrap;justify-content:center;gap:1.2cqw;width:70cqw}
        .tcc-add{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:600;padding:.8cqw 2cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .tcc-add{background:#27272A;color:#F4F4F5}
        .tcc-add.is-on{color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-tcc *{transition:none!important}}
      .tcc-box,.tcc-pool{width:82cqw}.tcc-box{padding:2.8cqw;gap:1cqw}.tcc-box .tcc-chip,.tcc-add{border:0;white-space:nowrap;padding:1.2cqw 1.7cqw;font-size:3.15cqw}.tcc-chip:not(.more){animation:wave-step var(--tcc-ms) var(--settle) both}
.rm-tcc .tcc-add.is-on{color:var(--signal-ink)}
`}</style>
      <div className="tcc-box">
        {!picked.length && (
          <span className="wave-hint">{cn ? "选择标签" : "Choose tags"}</span>
        )}
        {visible.map((id) => {
          const t = ALL_TAGS.find((x) => x.id === id)!;
          return (
            <button
              key={id}
              type="button"
              className="tcc-chip"
              aria-label={cn ? "移除" + t.zh : "Remove " + t.en}
              style={{
                animationDelay:
                  Math.max(0, picked.indexOf(id) - 2) * stagger + "ms",
              }}
              onClick={() => {
                focus.current = picked.indexOf(id);
                toggle(id);
              }}
            >
              {cn ? t.zh : t.en} ×
            </button>
          );
        })}
        {picked.length > 3 && (
          <button
            key="disclosure"
            type="button"
            className="tcc-chip more"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? (cn ? "收起" : "Less") : "+" + rest}
          </button>
        )}
      </div>
      <div className="tcc-pool">
        {ALL_TAGS.map((t) => (
          <button
            key={t.id}
            aria-pressed={picked.includes(t.id)}
            type="button"
            className={`tcc-add ${picked.includes(t.id) ? "is-on" : ""}`}
            onClick={() => toggle(t.id)}
          >
            {cn ? t.zh : t.en}
          </button>
        ))}
      </div>
    </div>
  );
}
