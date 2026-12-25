"use client";
import { useState } from "react";
import { Segments, Track, type ExampleProps } from "./Controls";
import "./DepthLab.css";

const PLANES = [
  { id: 0, no: "01", name: "画布底面", z: "z-index: 0", spec: "无投影 · 承载页面基色" },
  { id: 1, no: "02", name: "内容卡片", z: "z-index: 10", spec: "柔和环境光投影 · 清晰分层" },
  { id: 2, no: "03", name: "悬浮工具栏", z: "z-index: 20", spec: "毛玻璃模糊 · 贴近操作区" },
  { id: 3, no: "04", name: "模态弹窗", z: "z-index: 40", spec: "双层深投影 · 强聚焦层级" },
];

export default function DepthLab({ lesson = -1, onStudy }: ExampleProps) {
  const [viewMode, setViewMode] = useState(lesson === 0 ? 0 : 1);
  const [gap, setGap] = useState(lesson === 1 ? 44 : 28);
  const [elevation, setElevation] = useState(lesson === 2 ? 85 : 58);
  const [active, setActive] = useState(lesson === 3 ? 3 : 2);
  const exploded = viewMode === 1;
  const shadowAlpha = (elevation / 100) * 0.28;
  const blurPx = Math.round((elevation / 100) * 18);

  return (
    <section className="depth-lab">
      <div className="depth-stage">
        <div
          className={"depth-stack" + (exploded ? " is-3d" : "")}
          style={{ "--layer-gap": gap + "px" } as React.CSSProperties}
        >
          {PLANES.map((p, i) => {
            const on = active === i;
            const z = exploded ? i * gap : 0;
            return (
              <button
                key={p.id}
                type="button"
                className={"depth-plane p-" + i + (on ? " is-on" : "")}
                style={{
                  transform: `translateZ(${z}px)`,
                  boxShadow:
                    i === 0
                      ? "none"
                      : `0 ${Math.round(i * elevation * 0.22)}px ${Math.round(i * elevation * 0.5)}px rgba(0,0,0,${(shadowAlpha * (0.6 + i * 0.15)).toFixed(3)})`,
                  backdropFilter: i >= 2 ? `blur(${blurPx}px)` : undefined,
                }}
                onClick={() => {
                  setActive(i);
                  onStudy?.(3);
                }}
              >
                <small>{p.no}</small>
                <strong>{p.name}</strong>
                <span>{p.z}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="depth-controls">
        <div className="issue-row">
          <Segments
            label="视图模式"
            value={viewMode}
            set={(i) => {
              setViewMode(i);
              onStudy?.(0);
            }}
            options={["正视图", "3D 爆炸视图"]}
          />
          <div className="depth-spec">
            <b>{PLANES[active].name}</b>
            <span>{PLANES[active].spec}</span>
          </div>
        </div>

        <div className="depth-sliders">
          <div className="depth-row">
            <span>Z 轴层间距</span>
            <Track
              label="Z 轴层间距"
              min={12}
              max={52}
              step={1}
              value={gap}
              set={(v) => {
                setGap(v);
                onStudy?.(1);
              }}
            />
            <output>{gap} px</output>
          </div>
          <div className="depth-row">
            <span>投影与模糊</span>
            <Track
              label="投影与模糊"
              min={10}
              max={100}
              step={2}
              value={elevation}
              set={(v) => {
                setElevation(v);
                onStudy?.(4);
              }}
            />
            <output>{blurPx} px</output>
          </div>
        </div>
      </div>
    </section>
  );
}
