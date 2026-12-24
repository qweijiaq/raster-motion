"use client";

import React, { useRef, useState } from "react";
import type { Lang } from "@/lib/preferences";

export interface CrosshairGridDemoProps {
  lang: Lang;
  sceneId: string;
  snapRadius: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

const COLS = 6;
const ROWS = 4;

export function CrosshairGridDemo({
  lang,
  sceneId,
  snapRadius,
  reducedMotion = false,
}: CrosshairGridDemoProps) {
  const isDark = sceneId === "dark";
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{
    x: number;
    y: number;
    snapped: boolean;
    active: boolean;
    col: number;
  }>({ x: 50, y: 50, snapped: true, active: false, col: 4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let x = ((e.clientX - rect.left) / rect.width) * 100;
    let y = ((e.clientY - rect.top) / rect.height) * 100;
    x = Math.min(100, Math.max(0, x));
    y = Math.min(100, Math.max(0, y));

    const nearestX = Math.round(x / (100 / COLS)) * (100 / COLS);
    const nearestY = Math.round(y / (100 / ROWS)) * (100 / ROWS);
    const distPx = Math.hypot(
      ((x - nearestX) / 100) * rect.width,
      ((y - nearestY) / 100) * rect.height,
    );

    const snapped = distPx <= snapRadius;
    if (snapped) {
      x = nearestX;
      y = nearestY;
    }

    setPos({
      x,
      y,
      snapped,
      active: true,
      col: Math.min(COLS, Math.max(1, Math.floor((x / 100) * COLS) + 1)),
    });
  };

  const bg = isDark ? "bg-[#0F0F10] text-[#F5F4EF]" : "bg-[#26322a] text-white";
  const lineCol = isDark ? "rgba(245,244,239,0.1)" : "rgba(255,255,255,.19)";

  return (
    <div
      ref={boxRef}
      tabIndex={0}
      aria-label={
        lang === "zh"
          ? "方向键移动十字线"
          : "Move the crosshair with arrow keys"
      }
      onKeyDown={(e) => {
        const axis: Record<string, number[]> = {
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0],
          ArrowUp: [0, -1],
          ArrowDown: [0, 1],
        };
        if (!Object.prototype.hasOwnProperty.call(axis, e.key)) return;
        e.preventDefault();
        const [dx, dy] = axis[e.key];
        const col = Math.min(
          COLS,
          Math.max(0, Math.round((pos.x * COLS) / 100) + dx),
        );
        const row = Math.min(
          ROWS,
          Math.max(0, Math.round((pos.y * ROWS) / 100) + dy),
        );
        setPos({
          x: (100 * col) / COLS,
          y: (100 * row) / ROWS,
          col: Math.min(COLS, col + 1),
          active: true,
          snapped: true,
        });
      }}
      onPointerDown={handleMove}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full h-full select-none overflow-hidden cursor-crosshair ${bg}`}
      style={{
        backgroundImage: `linear-gradient(to right, ${lineCol} 1px, transparent 1px), linear-gradient(to bottom, ${lineCol} 1px, transparent 1px)${isDark ? "" : ",linear-gradient(#1117, #1112, #1118),url(/plates/hills.jpg)"}`,
        backgroundSize: `${100 / COLS}% ${100 / ROWS}%,auto,cover,cover`,
        backgroundPosition: "0 0,0 0,center,center",
      }}
    >
      {/* Dynamic 1px crosshair hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 w-[1px] bg-white opacity-80"
        style={{
          left: `${pos.x}%`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 h-[1px] bg-white opacity-80"
        style={{
          top: `${pos.y}%`,
        }}
      />

      {/* Precision magnetic intersection dot */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          width: pos.snapped ? "12px" : "6px",
          height: pos.snapped ? "12px" : "6px",
          backgroundColor: pos.snapped ? "var(--accent-swiss)" : "currentColor",
          transition: reducedMotion
            ? "none"
            : "width 160ms cubic-bezier(0.22,1,0.36,1), height 160ms cubic-bezier(0.22,1,0.36,1), background-color 140ms",
        }}
      />

      {/* Corner telemetry */}
      <div className="pointer-events-none absolute top-4 left-5 text-[10.5px] font-mono-tabular tracking-[0.08em] opacity-95">
        {lang === "zh" ? "移动鼠标吸附网格交点" : "MOVE TO SNAP INTERSECTIONS"}
      </div>
      <div className="pointer-events-none absolute bottom-4 right-5 text-[11px] font-mono-tabular font-semibold flex items-center gap-3">
        <span>C{String(pos.col).padStart(2, "0")}</span>
        <span className={"text-white"}>
          X {String(Math.round(pos.x)).padStart(3, "0")} · Y{" "}
          {String(Math.round(pos.y)).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}
