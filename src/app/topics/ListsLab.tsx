"use client";
import { useState } from "react";
import type { ExampleProps } from "./Controls";
import "./ListsLab.css";

const INIT = [
  { id: "a", t: "网格与比例校对" },
  { id: "b", t: "弹簧阻尼曲线微调" },
  { id: "c", t: "暗色主题对比度复核" },
  { id: "d", t: "导出无依赖源码包" },
];

export default function ListsLab({ onStudy }: ExampleProps) {
  const [items, setItems] = useState(INIT);
  const [removed, setRemoved] = useState<(typeof INIT)[number] | null>(null);

  function move(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    onStudy?.(1);
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
  }
  function drop(i: number) {
    onStudy?.(2);
    setRemoved(items[i]);
    setItems(items.filter((_, idx) => idx !== i));
  }
  function undo() {
    if (!removed) return;
    onStudy?.(3);
    setItems((prev) => [removed, ...prev]);
    setRemoved(null);
  }

  return (
    <section className="lists-lab">
      <div className="ll-list">
        {items.map((it, i) => (
          <div key={it.id} className="ll-row">
            <small>0{i + 1}</small>
            <strong>{it.t}</strong>
            <div className="ll-acts">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="上移">↑</button>
              <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="下移">↓</button>
              <button type="button" className="del" onClick={() => drop(i)}>归档</button>
            </div>
          </div>
        ))}
      </div>
      <div className="issue-row">
        <span style={{ fontSize: "13px", color: "var(--quiet)" }}>当前 {items.length} 项待办</span>
        {removed && <button type="button" className="ll-undo" onClick={undo}>撤销归档「{removed.t}」↶</button>}
      </div>
    </section>
  );
}
