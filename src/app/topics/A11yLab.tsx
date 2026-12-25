"use client";
import { useState } from "react";
import type { ExampleProps } from "./Controls";
import "./A11yLab.css";

export default function A11yLab({ onStudy }: ExampleProps) {
  const [on, setOn] = useState(true);
  const [reduced, setReduced] = useState(false);

  return (
    <section className="a11y-lab">
      <div className="a11y-grid">
        <div className="a11y-box">
          <small>常规动态</small>
          <div className="a11y-stage">
            <span className={"a11y-orb" + (on ? " is-on" : "")} />
          </div>
          <p>位移 + 弹性曲线传达方向与空间关系。</p>
        </div>
        <div className="a11y-box">
          <small>减少动态效果</small>
          <div className="a11y-stage">
            <span className={"a11y-orb is-calm" + (on ? " is-on" : "")} />
          </div>
          <p>关闭大位移，保留清晰透明度与状态色反馈。</p>
        </div>
      </div>
      <div className="issue-row">
        <button type="button" className="a11y-btn" onClick={() => { setOn((v) => !v); onStudy?.(0); }}>切换对比状态</button>
        <button type="button" className="a11y-pill" aria-pressed={reduced} onClick={() => { setReduced((v) => !v); onStudy?.(1); }}>
          {reduced ? "已模拟 Reduced Motion" : "模拟 Reduced Motion"}
        </button>
      </div>
    </section>
  );
}
