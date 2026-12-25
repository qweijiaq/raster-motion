"use client";
import React, { useState } from "react";
import { surface, dragAxis } from "./wave-input";
export function ThermostatRingDialDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [temp, set] = useState(22);
  const arc = Math.min(300, angle * 16);
  const amount = (temp - 16) / 14;
  function aim(x: number, y: number) {
    if (Math.hypot(x - 0.5, y - 0.5) < 0.2) return;
    const deg = (Math.atan2(x - 0.5, 0.5 - y) * 180) / Math.PI;
    set(Math.min(30, Math.max(16, Math.round(23 + (deg * 14) / arc))));
  }
  return (
    <div
      data-craft="thermostat-ring-dial"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.heatdial{position:relative;width:48cqw;margin-bottom:-6cqw}.heatdial circle{transition:transform var(--tempo) var(--settle),stroke-dasharray var(--tempo) var(--settle),stroke var(--tempo)}.heatdial b{position:absolute;inset:0;display:grid;place-items:center;font-size:10cqw;font-weight:580;letter-spacing:-.07em}`}</style>

      <div
        className="heatdial"
        {...dragAxis(cn ? "温度" : "Temperature", temp, 16, 30, set)}
        {...surface(aim)}
        aria-valuetext={temp + " °C"}
      >
        <svg width="100%" viewBox="0 0 100 100" aria-hidden>
          {[false, true].map((filled) => (
            <circle
              key={+filled}
              cx="50"
              cy="50"
              r="43"
              pathLength="360"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              stroke={
                filled
                  ? temp < 20
                    ? "#4191b9"
                    : temp > 25
                      ? "#ed6539"
                      : "var(--accent)"
                  : "var(--surface)"
              }
              strokeDasharray={`${arc * (filled ? amount : 1)} 360`}
              transform={`rotate(${-90 - arc / 2} 50 50)`}
            />
          ))}
          <circle
            cx="50"
            cy="7"
            r="4.4"
            fill="var(--ink)"
            style={{
              transformOrigin: "center",
              transform: `rotate(${arc * (amount - 0.5)}deg)`,
            }}
          />
        </svg>
        <b>{temp}°</b>
      </div>
      <div className="wave-row">
        <button
          type="button"
          className="wave-key"
          disabled={temp === 16}
          onClick={() => set(temp - 1)}
        >
          −
        </button>
        <output className="engraved">16 – 30 °C</output>
        <button
          type="button"
          className="wave-key"
          disabled={temp === 30}
          onClick={() => set(temp + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
