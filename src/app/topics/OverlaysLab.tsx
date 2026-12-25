"use client";
import { useState } from "react";
import { Segments, type ExampleProps } from "./Controls";
import "./OverlaysLab.css";

const KINDS = ["居中弹窗", "右侧抽屉", "底部面板"];

export default function OverlaysLab({ onStudy }: ExampleProps) {
  const [kind, setKind] = useState(0);
  const [open, setOpen] = useState(true);

  return (
    <section className="overlays-lab">
      <div className="ol-stage">
        <div className="ol-bg-hint">底层页面内容</div>
        <div className={"ol-backdrop" + (open ? " is-on" : "")} onClick={() => setOpen(false)} />
        <div className={`ol-panel kind-${kind}` + (open ? " is-on" : "")}>
          <small>0{kind + 1} · {KINDS[kind]}</small>
          <h3>浮层入场原点演示</h3>
          <p>{kind === 0 ? "轻抬缩放，遮罩先行柔化。" : kind === 1 ? "沿右侧边缘滑入，保留左侧上下文。" : "从底部上滑，单手拇指友好。"}</p>
          <button type="button" onClick={() => setOpen(false)}>关闭浮层</button>
        </div>
      </div>
      <div className="issue-row">
        <Segments
          label="浮层类型"
          value={kind}
          set={(i) => { setKind(i); setOpen(true); onStudy?.(i); }}
          options={KINDS}
        />
        <button type="button" className="ol-open" onClick={() => setOpen((v) => !v)}>
          {open ? "关闭预览" : "打开浮层"}
        </button>
      </div>
    </section>
  );
}
