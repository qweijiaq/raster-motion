"use client";
import React, { useState } from "react";
import { useAfter } from "./wave-input";
export function PaperPlaneLaunchDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  travel = 28,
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
  const [stage, set] = useState<"ready" | "flying" | "arrived">("ready");
  const after = useAfter();
  const durationMs = ms * 2.6;
  const height = Math.min(27, travel);
  const poses = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    const x = 6 + 38 * t + 26 * t * t,
      y = 31 + 2 * t * (1 - 1.4 * height) + (2.8 * height - 24) * t * t;
    const direction =
      (Math.atan2(2 - 2.8 * height + 2 * t * (2.8 * height - 24), 38 + 52 * t) *
        180) /
        Math.PI +
      29;
    return `${i * 5}%{transform:translate(${x - 6}cqw,${y - 31}cqw) rotate(${direction}deg)}`;
  }).join("");
  const name = "flightPath" + Math.round(height * 100);
  function launch() {
    if (stage === "flying") return;
    set("flying");
    after(() => set("arrived"), durationMs);
  }
  return (
    <div
      data-craft="paper-plane-launch"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.airmail{position:relative;width:80cqw;height:36cqw;margin-bottom:4cqw}.flightpath{opacity:.43}.foldplane{position:absolute;left:-.5cqw;top:25.31cqw;width:13cqw;transform:translate(0,0) rotate(-26deg)}.airmail[data-flight=flying] .foldplane{animation:var(--trajectory) var(--fly) linear both}.airmail[data-flight=arrived] .foldplane{transform:translate(64cqw,-22cqw) rotate(47deg)}`}</style>

      <style>{`@keyframes ${name}{${poses}}`}</style>
      <div
        className="airmail"
        data-flight={stage}
        style={
          {
            "--fly": durationMs + "ms",
            "--trajectory": name,
          } as React.CSSProperties
        }
      >
        <svg
          className="flightpath"
          viewBox="0 0 80 36"
          width="100%"
          height="100%"
          aria-hidden
        >
          <path
            d={`M6 31Q25 ${32 - Math.min(27, travel) * 1.4} 70 9`}
            fill="none"
            stroke="var(--sub)"
            strokeWidth=".45"
            strokeDasharray="1.5 2.5"
          />
        </svg>
        <svg className="foldplane" viewBox="0 0 48 42" aria-hidden>
          <path d="M2 14 46 1 32 40 20 26 12 33 12 21Z" fill="var(--accent)" />
          <path d="M12 21 46 1 20 26 12 33Z" fill="#982d1e" />
          <path d="M2 14 46 1 12 21Z" fill="#fa634f" />
        </svg>
      </div>
      <button
        type="button"
        className="wave-key primary"
        onClick={launch}
        aria-disabled={stage === "flying"}
      >
        {stage === "ready"
          ? cn
            ? "放飞纸飞机"
            : "Launch"
          : stage === "flying"
            ? cn
              ? "飞行中"
              : "In flight"
            : cn
              ? "再飞一次"
              : "Fly again"}
      </button>
    </div>
  );
}
