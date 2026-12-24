"use client";
import { useState } from "react";
import { BookCoverArtwork } from "@/assets/editorial-art";
import type { Lang } from "@/lib/preferences";

function Print({ index }: { index: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 360"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect
        width="480"
        height="360"
        fill={["#ff5028", "#223aca", "#ecdeaf"][index]}
      />
      <g fill={index === 1 ? "#fff9ec" : "#171613"}>
        <text x="24" y="71" fontSize="67" letterSpacing="-4" fontWeight="600">
          {["Forma", "Stereo", "Phase"][index]}
        </text>
        <text x="27" y="96" fontSize="13" fontWeight="500">
          Zürich / 2026
        </text>
        <text x="450" y="31" fontSize="16" fontWeight="500" textAnchor="end">
          0{index + 1} — 03
        </text>
        {index === 0 && (
          <g transform="translate(309 248) rotate(-32)">
            {Array.from({ length: 18 }, (_, i) => (
              <ellipse
                key={i}
                cx={i * 14 - 119}
                cy="0"
                rx="58"
                ry="141"
                stroke="#171613"
                strokeWidth="4"
                fill="none"
                transform={`rotate(${i * 2 - 17} ${i * 14 - 119} 0)`}
              />
            ))}
          </g>
        )}
        {index === 1 &&
          Array.from({ length: 14 }, (_, i) => (
            <circle
              key={i}
              cx={260 + i * 6}
              cy="240"
              r={176 - i * 11}
              fill="none"
              stroke="#f8f6ee"
              strokeWidth="5"
            />
          ))}
        {index === 2 &&
          Array.from({ length: 22 }, (_, i) => (
            <rect
              key={i}
              x={85 + i * 18}
              y={163 + 52 * Math.cos(i / 3)}
              width="12"
              height="210"
              transform="skewX(-9)"
            />
          ))}
      </g>
    </svg>
  );
}
export function AsymmetricSplitWipeDemo({
  lang,
  sceneId,
  duration,
  offsetDelay,
  speedScale = 1,
  reducedMotion,
  replayKey = 0,
}: {
  lang: Lang;
  sceneId: string;
  duration: number;
  offsetDelay: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
  replayKey?: number;
}) {
  const [turn, setTurn] = useState(0);
  const index = (turn + replayKey) % 3;
  const plate = (i: number) =>
    sceneId === "editions" ? (
      <BookCoverArtwork variant={(["grid", "type", "color"] as const)[i]} />
    ) : (
      <Print index={i} />
    );
  return (
    <button
      className="print"
      onClick={() => setTurn((t) => t + 1)}
      aria-label={lang === "zh" ? "下一张" : "Next print"}
    >
      {plate((index + 2) % 3)}
      {[0, 1].map((side) => (
        <span
          key={side + "-" + turn + "-" + replayKey}
          style={{
            clipPath: side ? "inset(0 0 0 38%)" : "inset(0 62% 0 0)",
            animation:
              reducedMotion || !(turn + replayKey)
                ? undefined
                : `panel-${side} ${duration / speedScale}ms cubic-bezier(.42,.06,.16,1) ${(side * Math.min(offsetDelay, duration * 0.18)) / speedScale}ms both`,
          }}
        >
          {plate(index)}
        </span>
      ))}
    </button>
  );
}
