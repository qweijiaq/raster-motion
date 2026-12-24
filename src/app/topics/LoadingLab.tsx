"use client";
import { useState } from "react";
import { Segments, type ExampleProps } from "./Controls";
import "./LoadingLab.css";

const MODES = ["骨架屏", "进度环", "渐清晰", "乐观更新"];

export default function LoadingLab({ onStudy }: ExampleProps) {
  const [mode, setMode] = useState(0);
  const [loading, setLoading] = useState(false);

  function trigger(nextMode = mode) {
    setMode(nextMode);
    setLoading(true);
    onStudy?.(nextMode);
    window.setTimeout(() => setLoading(false), 950);
  }

  return (
    <section className="loading-lab">
      <div className="loading-stage">
        {mode === 0 && (
          <div className={"ll-skel" + (loading ? " is-on" : "")}>
            {loading ? (<><i className="w60" /><i className="w100" /><i className="w80" /></>) : (<><strong>骨架屏无缝交接</strong><p>占位与正文等高，消除布局抖动。</p></>)}
          </div>
        )}
        {mode === 1 && (
          <div className="ll-ring-wrap">
            <svg viewBox="0 0 80 80" width="68" height="68">
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(128,128,128,.2)" strokeWidth="6" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="#E0311F" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={loading ? 0.65 : 0} transform="rotate(-90 40 40)" style={{ transition: "stroke-dashoffset .7s var(--glide)" }} />
            </svg>
            <strong>{loading ? "加载中 35%" : "加载完成 100%"}</strong>
          </div>
        )}
        {mode === 2 && (
          <div className={"ll-blur" + (loading ? " is-blur" : "")}>
            <strong>渐清晰揭示</strong>
            <p>低清预览先行，就绪后平滑清晰落定。</p>
          </div>
        )}
        {mode === 3 && (
          <div className="ll-opt">
            <strong>{loading ? "已收藏（同步中…）" : "已收藏 ✓"}</strong>
            <p>先立即反馈终态，后台异步确认。</p>
          </div>
        )}
      </div>
      <div className="issue-row">
        <Segments label="加载策略" value={mode} set={trigger} options={MODES} />
        <button type="button" className="ll-btn" onClick={() => trigger(mode)}>重播体验</button>
      </div>
    </section>
  );
}
