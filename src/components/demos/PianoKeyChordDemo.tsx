"use client";
import React, { useState } from "react";
export function PianoKeyChordDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  lift = 10,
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
  const [down, set] = useState([0, 2, 4]);
  const notes = ["C", "D", "E", "F", "G", "A", "B"];
  function press(i: number) {
    set((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].sort()));
  }
  return (
    <div
      data-craft="piano-key-chord"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.chordbed{display:flex;padding:1.2cqw 1.2cqw 2.6cqw;position:relative;background:#161617;border-radius:1.8cqw;box-shadow:var(--lift-shadow);perspective:95cqw}.chordbed button{width:8.65cqw;height:31cqw;margin-right:.35cqw;display:flex;justify-content:center;align-items:flex-end;padding-bottom:2cqw;border-radius:.65cqw;background:#f7f7f5;color:#222;font-size:3.2cqw;font-weight:600;box-shadow:0 1.3cqw #bfbfc3;transform-origin:top;transition:transform var(--tempo) var(--snap),background var(--tempo),box-shadow var(--tempo)}:is([data-theme='dark'] [data-craft='piano-key-chord'],[data-craft='piano-key-chord'][data-dark='true']) .chordbed{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 18px 34px -18px rgba(0,0,0,.8)}:is([data-theme='dark'] [data-craft='piano-key-chord'],[data-craft='piano-key-chord'][data-dark='true']) .chordbed button{background:#e7e5e0;box-shadow:0 1.3cqw #8f8f96}.chordbed button[aria-pressed=true]{background:#dc371f!important;color:#fff!important;transform:translateY(var(--dip)) rotateX(9deg);box-shadow:0 .45cqw #a42511!important}.chordbed i{position:absolute;top:1.2cqw;width:5cqw;height:17cqw;background:linear-gradient(#0f0f10,#303035);border-radius:0 0 .85cqw .85cqw;box-shadow:0 .9cqw #111;translate:-50% 0;pointer-events:none}`}</style>

      <div
        className="chordbed"
        style={{ "--dip": lift / 8 + "cqw" } as React.CSSProperties}
      >
        {notes.map((n, i) => (
          <button
            type="button"
            key={n}
            onClick={() => press(i)}
            aria-pressed={down.includes(i)}
          >
            {n}
          </button>
        ))}
        {[1, 2, 4, 5, 6].map((k) => (
          <i
            key={k}
            aria-hidden
            style={{ left: `calc(${k * 9}cqw + 1.2cqw)` }}
          />
        ))}
      </div>
      <div className="wave-row">
        {[
          [0, 2, 4],
          [1, 3, 5],
        ].map((a, i) => (
          <button
            type="button"
            key={i}
            className="wave-key"
            aria-pressed={a.join() === down.join()}
            onClick={() => set(a)}
          >
            {i ? "Dm" : "C"}
          </button>
        ))}
        <output className="engraved">
          {down.map((i) => notes[i]).join(" ") || (cn ? "未按下" : "No keys")}
        </output>
      </div>
    </div>
  );
}
