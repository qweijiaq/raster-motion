"use client";
import { useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { Segments, Track, type ExampleProps } from "./Controls";
import "./ColorLab.css";

const PALETTES = [
  { name: "苏黎世红", ink: "#E0311F", sub: "#18181B", hex: "#E0311F" },
  { name: "巴塞尔青", ink: "#1D4ED8", sub: "#0F172A", hex: "#1D4ED8" },
  { name: "日内瓦绿", ink: "#15803D", sub: "#14261C", hex: "#15803D" },
  { name: "暗房黑", ink: "#18181B", sub: "#52525B", hex: "#18181B" },
];

function luminance(hex: string) {
  const c = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => {
    const v = parseInt(c.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function contrast(a: string, b: string) {
  const l1 = luminance(a),
    l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
function paperHex(temp: number, inverted: boolean) {
  if (inverted) return "#161618";
  const t = (temp - 2700) / (7500 - 2700);
  const r = Math.round(252 - t * 14);
  const g = Math.round(246 - t * 4);
  const b = Math.round(232 + t * 18);
  return "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");
}

export default function ColorLab({ lesson = -1, onStudy }: ExampleProps) {
  const [palIdx, setPalIdx] = useState(lesson === 0 ? 1 : 0);
  const [temp, setTemp] = useState(lesson === 1 ? 3200 : 4800);
  const [shift, setShift] = useState(lesson === 2 ? 10 : 4);
  const [inverted, setInverted] = useState(lesson === 4);

  const pal = PALETTES[palIdx];
  const bg = paperHex(temp, inverted);
  const fg = inverted ? "#F4F4F5" : pal.ink;
  const ratio = contrast(fg, bg);
  const animRatio = useAnimatedNumber(ratio, 260);
  const animTemp = Math.round(useAnimatedNumber(temp, 200));

  return (
    <section className="color-lab">
      <div
        className="color-stage"
        style={{ background: bg, color: inverted ? "#F4F4F5" : "#18181B" }}
      >
        <div className="swatch-art" aria-hidden>
          <span
            className="ink-circle primary"
            style={{
              background: pal.ink,
              transform: `translate(${-shift}px, ${-shift * 0.5}px)`,
            }}
          />
          <span
            className="ink-circle secondary"
            style={{
              background: inverted ? "#F4F4F5" : "#18181B",
              transform: `translate(${shift}px, ${shift * 0.5}px)`,
            }}
          />
        </div>
        <div className="color-specimen">
          <small style={{ color: fg }}>
            {pal.name} · {animTemp}K
          </small>
          <h2 style={{ color: fg }}>套印与对比度</h2>
          <p style={{ color: inverted ? "#D4D4D8" : "#3F3F46" }}>
            调整纸面色温与套印偏移，实时核验文字与底色的 WCAG 对比度。
          </p>
          <div className="wcag-row">
            <strong>{animRatio.toFixed(2)}:1</strong>
            <span className={ratio >= 4.5 ? "pass" : "warn"}>
              AA {ratio >= 4.5 ? "✓" : "×"}
            </span>
            <span className={ratio >= 7 ? "pass" : "warn"}>
              AAA {ratio >= 7 ? "✓" : "×"}
            </span>
          </div>
        </div>
      </div>

      <div className="color-controls">
        <div className="issue-row">
          <Segments
            label="印刷色票"
            value={palIdx}
            set={(i) => {
              setPalIdx(i);
              onStudy?.(0);
            }}
            options={PALETTES.map((p) => p.name)}
          />
          <button
            type="button"
            className="invert-btn"
            aria-pressed={inverted}
            onClick={() => {
              setInverted((v) => !v);
              onStudy?.(4);
            }}
          >
            {inverted ? "切回浅色纸面" : "明暗反转"}
          </button>
        </div>

        <div className="color-sliders">
          <div className="color-slider-row">
            <span>纸面色温</span>
            <Track
              label="纸面色温"
              min={2700}
              max={7500}
              step={100}
              value={temp}
              set={(v) => {
                setTemp(v);
                onStudy?.(1);
              }}
            />
            <output>{animTemp}K</output>
          </div>
          <div className="color-slider-row">
            <span>套印偏移</span>
            <Track
              label="套印偏移"
              min={0}
              max={18}
              step={1}
              value={shift}
              set={(v) => {
                setShift(v);
                onStudy?.(2);
              }}
            />
            <output>{shift} px</output>
          </div>
        </div>
      </div>
    </section>
  );
}
