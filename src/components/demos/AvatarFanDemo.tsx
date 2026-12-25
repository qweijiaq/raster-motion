"use client";
import React, { useState } from "react";

export function AvatarFanDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  spread = 26,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const people =
    lang === "zh"
      ? [
          {
            mono: "林",
            name: "林知夏",
            role: "视觉总监",
            bg: "#18181B",
            ink: "#FFFFFF",
          },
          {
            mono: "周",
            name: "周予安",
            role: "交互架构",
            bg: "#E0311F",
            ink: "#FFFFFF",
          },
          {
            mono: "陈",
            name: "陈墨白",
            role: "字体排版",
            bg: "#FFFFFF",
            ink: "#18181B",
          },
          {
            mono: "许",
            name: "许澄",
            role: "动效工程",
            bg: "#3F3F46",
            ink: "#FFFFFF",
          },
          {
            mono: "顾",
            name: "顾清远",
            role: "设计系统",
            bg: "#E4E4E7",
            ink: "#18181B",
          },
        ]
      : [
          {
            mono: "AL",
            name: "Anna Lind",
            role: "Visual Director",
            bg: "#18181B",
            ink: "#FFFFFF",
          },
          {
            mono: "MK",
            name: "Max Keller",
            role: "Interaction",
            bg: "#E0311F",
            ink: "#FFFFFF",
          },
          {
            mono: "CH",
            name: "Claire H.",
            role: "Typography",
            bg: "#FFFFFF",
            ink: "#18181B",
          },
          {
            mono: "JR",
            name: "Jonas Roth",
            role: "Motion Eng.",
            bg: "#3F3F46",
            ink: "#FFFFFF",
          },
          {
            mono: "SN",
            name: "Sofia N.",
            role: "Systems",
            bg: "#E4E4E7",
            ink: "#18181B",
          },
        ];

  const [active, setActive] = useState(1);

  return (
    <div
      className="rm-af"
      data-craft="avatar-fan"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--af-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-af{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-af[data-dark="true"],[data-theme="dark"] .rm-af{background:#111112;color:#F4F4F5}
        .rm-af *{box-sizing:border-box}
        .af-row{display:flex;align-items:center;justify-content:center;padding:2cqw 0}
        .af-disc{appearance:none;border:.75cqw solid #F4F4F5;width:13.8cqw;height:13.8cqw;border-radius:50%;margin-left:-3.2cqw;font:inherit;font-size:3.6cqw;font-weight:660;cursor:pointer;display:grid;place-items:center;position:relative;box-shadow:0 1.2cqw 2.6cqw -0.8cqw rgba(0,0,0,.18);transition:transform var(--af-ms) var(--settle),box-shadow var(--af-ms) ease,border-color var(--af-ms) ease}
        .rm-af[data-dark="true"] .af-disc,[data-theme="dark"] .rm-af .af-disc{border-color:#111112;box-shadow:0 1.4cqw 2.8cqw -0.8cqw rgba(0,0,0,.6)}
        .af-disc:first-child{margin-left:0}
        .af-disc[aria-pressed="true"]{border-color:#E0311F;box-shadow:0 2.2cqw 4.2cqw -1cqw rgba(0,0,0,.28)}
        .af-caption{background:#FFFFFF;border-radius:99px;padding:1.6cqw 3.8cqw;display:flex;align-items:center;gap:1.8cqw;box-shadow:0 1.4cqw 3.2cqw -1.2cqw rgba(0,0,0,.1);font-size:2.92cqw;transition:transform var(--af-ms) var(--settle)}
        .rm-af[data-dark="true"] .af-caption,[data-theme="dark"] .rm-af .af-caption{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 1.6cqw 3.6cqw -1.2cqw rgba(0,0,0,.55)}
        .af-caption strong{font-weight:640}
        .af-caption span{opacity:.7;font-weight:500}
        .af-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-af *{transition:none!important}}
      `}</style>

      <div className="af-row">
        {people.map((p, i) => {
          const isAct = i === active;
          const dir = i === active ? 0 : i < active ? -1 : 1;
          const shift =
            dir * (spread / 10) * (Math.abs(i - active) === 1 ? 1 : 0.72);
          return (
            <button
              key={p.name}
              type="button"
              className="af-disc"
              aria-pressed={isAct}
              aria-label={`${p.name} · ${p.role}`}
              style={{
                background: p.bg,
                color: p.ink,
                zIndex: isAct ? 10 : 5 - Math.abs(i - active),
                transform: `translateX(${shift.toFixed(2)}cqw) translateY(${isAct ? -2.4 : 0}cqw) scale(${isAct ? 1.12 : 0.96})`,
              }}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              {p.mono}
            </button>
          );
        })}
      </div>

      <div className="af-caption" aria-live="polite">
        <i className="af-dot" aria-hidden />
        <strong>{people[active].name}</strong>
        <span>{people[active].role}</span>
      </div>
    </div>
  );
}
