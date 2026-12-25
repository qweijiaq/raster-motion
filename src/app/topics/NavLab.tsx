"use client";
import { useState } from "react";
import { Segments, type ExampleProps } from "./Controls";
import "./NavLab.css";

const TABS = ["概览", "组件", "专题", "规范"];
const CRUMB = ["Raster", "组件库", "导航系统", "面包屑"];

export default function NavLab({ onStudy }: ExampleProps) {
  const [tab, setTab] = useState(1);
  const [depth, setDepth] = useState(3);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className="nav-lab">
      <div className="nav-shell">
        <aside className={collapsed ? "is-shut" : ""}>
          <button type="button" className="nav-rail-btn" onClick={() => { setCollapsed((v) => !v); onStudy?.(2); }}>
            {collapsed ? "»" : "« 收起"}
          </button>
          {TABS.map((t, i) => (
            <button key={t} type="button" aria-pressed={tab === i} onClick={() => { setTab(i); onStudy?.(0); }}>
              <span>0{i + 1}</span>{!collapsed && t}
            </button>
          ))}
        </aside>
        <div className="nav-main">
          <div className="nav-tabs">
            <Segments label="顶部标签" value={tab} set={(i) => { setTab(i); onStudy?.(0); }} options={TABS} />
          </div>
          <nav className="nav-crumb" aria-label="面包屑">
            {CRUMB.slice(0, depth + 1).map((c, i) => (
              <button key={c} type="button" onClick={() => { setDepth(i); onStudy?.(1); }}>
                {i > 0 && <em>/</em>}{c}
              </button>
            ))}
          </nav>
          <div className="nav-pane">
            <strong>{TABS[tab]} · {CRUMB[depth]}</strong>
            <p>左侧栏折叠、顶部标签滑移与面包屑层级推进共享同一套克制节奏。</p>
            {depth < 3 && (
              <button type="button" className="nav-drill" onClick={() => setDepth((d) => Math.min(3, d + 1))}>
                深入下一级 →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
