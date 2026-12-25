"use client";
import { useState } from "react";
import type { ExampleProps } from "./Controls";
import "./SearchLab.css";

const DATA = [
  { t: "年册台历", g: "控件" },
  { t: "齿孔票根", g: "反馈" },
  { t: "丝滑下拉框", g: "控件" },
  { t: "光学对焦环", g: "实验" },
  { t: "橡皮筋开关", g: "控件" },
  { t: "灵动胶囊", g: "反馈" },
];

export default function SearchLab({ onStudy }: ExampleProps) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("全部");

  const filtered = DATA.filter((d) => (tag === "全部" || d.g === tag) && (!q.trim() || d.t.includes(q.trim())));

  return (
    <section className="search-lab">
      <div className="sl-bar">
        <input value={q} onChange={(e) => { setQ(e.target.value); onStudy?.(0); }} placeholder="输入关键词即时检索…" aria-label="检索关键词" />
        <div className="sl-tags">
          {["全部", "控件", "反馈", "实验"].map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => { setTag(t); onStudy?.(1); }}>{t}</button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className="sl-grid">
          {filtered.map((item) => (
            <div key={item.t} className="sl-item">
              <span>{item.g}</span>
              <strong>{item.t}</strong>
            </div>
          ))}
        </div>
      ) : (
        <div className="sl-empty">
          <p>未找到匹配项</p>
          <button type="button" onClick={() => { setQ(""); setTag("全部"); onStudy?.(3); }}>重置筛选</button>
        </div>
      )}
    </section>
  );
}
