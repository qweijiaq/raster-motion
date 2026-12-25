"use client";
import React, { useState } from "react";

export function TimelineMilestoneRailDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  travel = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const labels = cn
    ? ["草案", "评审", "定稿", "发布"]
    : ["Draft", "Review", "Final", "Publish"];
  const [step, set] = useState(1);

  return (
    <div
      data-craft="timeline-milestone-rail"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.milestones{display:flex;position:relative}.milestone-rail{position:absolute;left:10.5cqw;right:10.5cqw;top:4.6cqw;height:.8cqw;background:var(--surface)}.milestone-rail i{display:block;background:var(--ink);width:var(--start);height:100%;transition:width var(--tempo) var(--settle)}.milestones button{position:relative;width:21cqw;display:grid;place-items:center;gap:4cqw;padding-top:3cqw;color:var(--sub);font-size:3cqw}.milestones b{border-radius:50%;width:4cqw;height:4cqw;background:#aaaab2;transition:background var(--tempo),scale var(--tempo) var(--snap)}.milestones [data-past=true] b{background:var(--ink)}.milestones [aria-current] b{background:var(--accent);scale:1.45}.milestones [aria-current]{font-weight:660;color:var(--ink);animation:mark-step var(--tempo) var(--snap)}@keyframes mark-step{50%{translate:0 var(--lift)}}`}</style>

      <output className="readout">
        <span key={step} className="wave-step">
          {labels[step]}
        </span>
        　<span className="engraved">0{step + 1} / 04</span>
      </output>
      <div
        className="milestones"
        style={
          {
            "--start": step * 21 + "cqw",
            "--lift": -travel / 12 + "cqw",
          } as React.CSSProperties
        }
      >
        <div className="milestone-rail">
          <i />
        </div>
        {labels.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-current={i === step ? "step" : undefined}
            data-past={i <= step}
            onClick={() => set(i)}
          >
            <b />
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
