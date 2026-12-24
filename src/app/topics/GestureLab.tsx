"use client";
import { useRef, useState } from "react";
import { Segments, type ExampleProps } from "./Controls";
import "./GestureLab.css";

const MODES = ["橡皮筋阻尼", "抛投吸附", "磁吸锚点"];
const DETENTS = [-140, 0, 140];
const ANCHORS = [
  { x: -120, y: -64, label: "A" },
  { x: 120, y: -64, label: "B" },
  { x: -120, y: 64, label: "C" },
  { x: 120, y: 64, label: "D" },
];

function rubber(d: number, limit = 110) {
  if (Math.abs(d) <= limit) return d;
  const over = Math.abs(d) - limit;
  const damp = over / (1 + over / 140);
  return Math.sign(d) * (limit + damp);
}

export default function GestureLab({ lesson = -1, onStudy }: ExampleProps) {
  const [mode, setMode] = useState(lesson === 1 ? 1 : lesson === 2 ? 2 : 0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [velocity, setVelocity] = useState(0);
  const [status, setStatus] = useState("拖动圆盘体验物理反馈");

  const start = useRef({ x: 0, y: 0, lx: 0, lt: 0 });

  function onDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setVelocity(0);
    start.current = { x: e.clientX - pos.x, y: e.clientY - pos.y, lx: e.clientX, lt: performance.now() };
    setStatus("拖拽中…");
  }

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - start.current.lt);
    const vx = Math.round(((e.clientX - start.current.lx) / dt) * 1000);
    start.current.lx = e.clientX;
    start.current.lt = now;
    setVelocity(vx);

    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    if (mode === 0) {
      setPos({ x: rubber(dx, 90), y: 0 });
      onStudy?.(0);
    } else if (mode === 1) {
      setPos({ x: Math.max(-180, Math.min(180, dx)), y: 0 });
      onStudy?.(1);
    } else {
      let nx = Math.max(-150, Math.min(150, dx));
      let ny = Math.max(-85, Math.min(85, dy));
      for (const a of ANCHORS) {
        if (Math.hypot(nx - a.x, ny - a.y) < 42) {
          nx = a.x;
          ny = a.y;
        }
      }
      setPos({ x: nx, y: ny });
      onStudy?.(2);
    }
  }

  function onUp() {
    if (!dragging) return;
    setDragging(false);
    if (mode === 0) {
      setPos({ x: 0, y: 0 });
      setStatus("弹性归位");
      onStudy?.(3);
    } else if (mode === 1) {
      const projected = pos.x + velocity * 0.14;
      const target = DETENTS.reduce((best, cur) =>
        Math.abs(cur - projected) < Math.abs(best - projected) ? cur : best,
      );
      setPos({ x: target, y: 0 });
      setStatus(target < 0 ? "吸附左侧" : target > 0 ? "吸附右侧" : "吸附居中");
    } else {
      setStatus("保持在当前磁吸点");
    }
  }

  return (
    <section className="gesture-lab">
      <div className="gesture-stage">
        {mode === 1 && (
          <div className="detent-marks" aria-hidden>
            {DETENTS.map((d) => (
              <span key={d} style={{ left: `calc(50% + ${d}px)` }} />
            ))}
          </div>
        )}
        {mode === 2 &&
          ANCHORS.map((a) => (
            <span
              key={a.label}
              className="mag-anchor"
              style={{ transform: `translate(${a.x}px, ${a.y}px)` }}
              aria-hidden
            >
              {a.label}
            </span>
          ))}
        <button
          type="button"
          className={"gesture-puck" + (dragging ? " is-drag" : "")}
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {mode === 0 ? "拉" : mode === 1 ? "甩" : "拖"}
        </button>
      </div>

      <div className="gesture-controls">
        <div className="issue-row">
          <Segments
            label="物理场"
            value={mode}
            set={(i) => {
              setMode(i);
              setPos({ x: 0, y: 0 });
              setVelocity(0);
              setStatus(MODES[i] + "已就绪");
            }}
            options={MODES}
          />
          <button
            type="button"
            className="gesture-reset"
            onClick={() => {
              setPos({ x: 0, y: 0 });
              setVelocity(0);
              setStatus("已回中");
            }}
          >
            回中
          </button>
        </div>
        <div className="telemetry">
          <div><small>位移 X</small><b>{Math.round(pos.x)} px</b></div>
          <div><small>瞬时速度</small><b>{velocity} px/s</b></div>
          <div><small>状态</small><b>{status}</b></div>
        </div>
      </div>
    </section>
  );
}
