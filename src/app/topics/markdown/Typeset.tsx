"use client";
import "./proof.css";
import { useState, useRef } from "react";

// Keep glyph identity across line breaks. The proof is a fixed-size print specimen.
export function Typeset({ source }: { source: string }) {
  const [columns, set] = useState(13);
  const drag = useRef<number | null>(null);
  const [moving, move] = useState(false);
  const min = 9,
    max = 18;
  const glyphs = Array.from(source.replace(/\s+/gu, "")).slice(0, 45);
  const rows = Math.ceil(glyphs.length / columns);
  function update(n: number) {
    set(Math.min(max, Math.max(min, Math.round(n))));
  }
  function track(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    update(min + ((e.clientX - rect.left) * (max - min)) / rect.width);
  }
  return (
    <section className="typeset" aria-label="行长实验">
      <div className="proof">
        <div className="proof-label">
          <span>行长实验</span>
          <span>{rows} 行</span>
        </div>
        <div className="proof-metric">
          <strong>{columns}</strong> 字 / 行
        </div>
        <div
          style={
            {
              "--rows": Math.max(3, Math.ceil(glyphs.length / min)),
            } as React.CSSProperties
          }
          className="proof-text"
          aria-label={glyphs.join("")}
        >
          {glyphs.map((g, i) => (
            <span
              key={i}
              aria-hidden
              style={{
                transform:
                  "translate(" +
                  (i % columns) * 100 +
                  "%, " +
                  Math.floor(i / columns) * 100 +
                  "%)",
                color: i % columns === 0 ? "var(--proof-red)" : undefined,
                transitionDelay: moving ? "0ms" : Math.min(i * 3, 80) + "ms",
              }}
            >
              {g}
            </span>
          ))}
        </div>
        <div
          className="proof-ruler"
          role="slider"
          tabIndex={0}
          aria-label="每行字数"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={columns}
          aria-valuetext={"每行 " + columns + " 字，共 " + rows + " 行"}
          onKeyDown={(e) => {
            const keys: Record<string, number> = {
              ArrowRight: columns + 1,
              ArrowUp: columns + 1,
              ArrowLeft: columns - 1,
              ArrowDown: columns - 1,
              Home: min,
              End: max,
            };
            if (e.key in keys) {
              e.preventDefault();
              update(keys[e.key]);
            }
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = e.pointerId;
            move(true);
            track(e);
          }}
          onPointerMove={(e) => {
            if (drag.current === e.pointerId) track(e);
          }}
          onLostPointerCapture={() => {
            drag.current = null;
            move(false);
          }}
        >
          {Array.from({ length: max - min + 1 }, (_, i) => (
            <span key={i} data-picked={i + min === columns}>
              {i + min}
            </span>
          ))}
          <i style={{ left: (100 * (columns - min)) / (max - min) + "%" }} />
        </div>
      </div>
    </section>
  );
}
