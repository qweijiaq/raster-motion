"use client";
import { useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { Segments, Track, type ExampleProps } from "./Controls";
import "./GridLab.css";

const SCALES = [1.2, 1.25, 1.414];
const GRID_MODES = ["12 列", "黄金比例", "8pt 栅格"];
const LAYOUTS = ["经典左文", "非对称", "居中画册"];

export default function GridLab({ lesson = -1, onStudy }: ExampleProps) {
  const [gridMode, setGridMode] = useState(lesson === 0 ? 1 : 0);
  const [scaleIdx, setScaleIdx] = useState(lesson === 1 ? 2 : 1);
  const [layoutIdx, setLayoutIdx] = useState(lesson === 2 ? 1 : 0);
  const [gutter, setGutter] = useState(lesson === 3 ? 28 : 16);
  const [showOverlay, setShowOverlay] = useState(lesson !== 4 ? true : true);

  const ratio = SCALES[scaleIdx];
  const baseSize = 15;
  const h2Size = Math.round(baseSize * ratio);
  const h1Size = Math.round(baseSize * ratio * ratio * ratio);
  const animH1 = Math.round(useAnimatedNumber(h1Size, 260));
  const animH2 = Math.round(useAnimatedNumber(h2Size, 240));
  const animGutter = Math.round(useAnimatedNumber(gutter, 180));

  const colCount = gridMode === 0 ? 12 : gridMode === 1 ? 2 : 8;

  return (
    <section className="grid-lab">
      <div className="grid-stage" data-layout={layoutIdx}>
        {showOverlay && (
          <div
            className={"grid-overlay mode-" + gridMode}
            style={{ gap: gutter + "px" }}
            aria-hidden
          >
            {Array.from({ length: colCount }, (_, i) => (
              <span key={i} />
            ))}
          </div>
        )}
        <div className={"poster-canvas layout-" + layoutIdx} style={{ gap: gutter + "px" }}>
          <div className="poster-head">
            <small>SWISS GRID · {GRID_MODES[gridMode]}</small>
            <h2 style={{ fontSize: h1Size + "px" }}>秩序与留白</h2>
          </div>
          <div className="poster-body">
            <h3 style={{ fontSize: h2Size + "px" }}>比例决定阅读节奏</h3>
            <p>
              栏宽与栏间距共同建立视觉韵律。切换上方网格或拖动间距，观察模块如何保持对齐与呼吸感。
            </p>
          </div>
          <div className="poster-block" aria-hidden />
        </div>
      </div>

      <div className="grid-controls">
        <div className="issue-row">
          <Segments
            label="网格体系"
            value={gridMode}
            set={(i) => {
              setGridMode(i);
              onStudy?.(0);
            }}
            options={GRID_MODES}
          />
          <Segments
            label="字阶倍率"
            value={scaleIdx}
            set={(i) => {
              setScaleIdx(i);
              onStudy?.(1);
            }}
            options={["1.20", "1.25", "1.414"]}
          />
          <Segments
            label="版式预设"
            value={layoutIdx}
            set={(i) => {
              setLayoutIdx(i);
              onStudy?.(2);
            }}
            options={LAYOUTS}
          />
        </div>

        <div className="grid-slider-row">
          <span>栏间距</span>
          <Track
            label="栏间距"
            min={8}
            max={36}
            step={1}
            value={gutter}
            set={(v) => {
              setGutter(v);
              onStudy?.(3);
            }}
          />
          <output>{animGutter} px</output>
          <button
            type="button"
            aria-pressed={showOverlay}
            onClick={() => {
              setShowOverlay((v) => !v);
              onStudy?.(4);
            }}
          >
            {showOverlay ? "隐藏网格线" : "显示网格线"}
          </button>
        </div>

        <div className="scale-ladder">
          <div><small>H1</small><b>{animH1} px</b></div>
          <div><small>H2</small><b>{animH2} px</b></div>
          <div><small>BODY</small><b>{baseSize} px</b></div>
          <div><small>RATIO</small><b>{ratio.toFixed(3)}</b></div>
        </div>
      </div>
    </section>
  );
}
