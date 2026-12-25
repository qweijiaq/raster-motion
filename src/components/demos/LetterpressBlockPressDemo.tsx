"use client";
import React, { useState } from "react";
export function LetterpressBlockPressDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 420,
  lift = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [pressed, set] = useState(false);
  const toggle = () => set((v) => !v);
  return (
    <div
      data-craft="letterpress-block-press"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.typeproof{width:54cqw;height:40cqw;display:grid;place-items:center;border-radius:1.4cqw;box-shadow:var(--lift-shadow);position:relative;transition:transform var(--tempo) var(--snap)}
.typeproof span{font:700 28cqw/1 Georgia,serif;color:#ece9e1;text-shadow:0 var(--lift) calc(var(--lift) * 1.8) #45382965,-.45cqw -.45cqw .34cqw #fffffff5;transform:translateY(-2cqw);transition:transform var(--tempo) var(--settle),text-shadow var(--tempo),color var(--tempo)}
.typeproof[aria-pressed=true] span{transform:translateY(-1cqw);text-shadow:0 -.5cqw .4cqw #42362077,0 .48cqw .35cqw #fff;color:#cec8bd}.typeproof small{position:absolute;bottom:2.8cqw;font-size:2.44cqw;color:#68635a;letter-spacing:.12em}`}</style>

      <button
        className="typeproof"
        type="button"
        aria-pressed={pressed}
        aria-label={cn ? "压印样张" : "Press proof"}
        onClick={toggle}
        style={
          {
            "--lift": lift / 10 + "cqw",
            background: sceneId === "cream" ? "#f3ebdc" : "#ebe9e3",
          } as React.CSSProperties
        }
      >
        <span>R</span>
        <small>24 PT　 /　 ROMAN</small>
      </button>
      <button type="button" className="wave-key" onClick={toggle}>
        {pressed
          ? cn
            ? "抬起字模"
            : "Raise type"
          : cn
            ? "压入纸面"
            : "Press type"}
      </button>
    </div>
  );
}
