"use client";
import { useState } from "react";
import type { ExampleProps } from "./Controls";
import "./IconsLab.css";

export default function IconsLab({ onStudy }: ExampleProps) {
  const [menu, setMenu] = useState(false);
  const [plus, setPlus] = useState(false);
  const [play, setPlay] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slow, setSlow] = useState(false);
  const ms = slow ? 900 : 280;

  return (
    <section className="icons-lab" style={{ "--ic-ms": ms + "ms" } as React.CSSProperties}>
      <div className="icons-grid">
        <button type="button" className="ic-card" onClick={() => { setMenu((v) => !v); onStudy?.(0); }}>
          <svg viewBox="0 0 40 40" width="44" height="44">
            <line x1="8" y1={menu ? "20" : "13"} x2="32" y2={menu ? "20" : "13"} stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transform: menu ? "rotate(45deg)" : "none" }} />
            <line x1="8" y1={menu ? "20" : "27"} x2="32" y2={menu ? "20" : "27"} stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transform: menu ? "rotate(-45deg)" : "none" }} />
          </svg>
          <span>菜单 ↔ 关闭</span>
        </button>

        <button type="button" className="ic-card" onClick={() => { setPlus((v) => !v); onStudy?.(1); }}>
          <svg viewBox="0 0 40 40" width="44" height="44">
            <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="10" x2="20" y2="30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transform: plus ? "rotate(90deg) scaleY(0)" : "none" }} />
          </svg>
          <span>加号 ↔ 减号</span>
        </button>

        <button type="button" className="ic-card" onClick={() => { setPlay((v) => !v); onStudy?.(2); }}>
          <svg viewBox="0 0 40 40" width="44" height="44">
            {play ? (
              <><rect x="11" y="10" width="6" height="20" rx="2" fill="var(--hot)" /><rect x="23" y="10" width="6" height="20" rx="2" fill="var(--hot)" /></>
            ) : (
              <polygon points="13,9 32,20 13,31" fill="currentColor" />
            )}
          </svg>
          <span>播放 ↔ 暂停</span>
        </button>

        <button type="button" className="ic-card" onClick={() => { setCopied((v) => !v); onStudy?.(3); }}>
          <svg viewBox="0 0 40 40" width="44" height="44">
            {copied ? (
              <path d="M9 21 L17 29 L32 12" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <><rect x="14" y="14" width="16" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2.6" /><rect x="9" y="8" width="16" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2.6" opacity=".45" /></>
            )}
          </svg>
          <span>复制 ↔ 对勾</span>
        </button>
      </div>
      <div className="issue-row">
        <span style={{ fontSize: "13px", color: "var(--quiet)" }}>点击任意图标观察笔画变形</span>
        <button type="button" className="ic-slow" aria-pressed={slow} onClick={() => setSlow((v) => !v)}>
          {slow ? "0.3× 慢速中" : "1× 正常速度"}
        </button>
      </div>
    </section>
  );
}
