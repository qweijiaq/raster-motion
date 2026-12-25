"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";

type Person = { id: number; zh: string; en: string; x: number; y: number };
type Clue = { id: string; zh: string; en: string; nodes: number[] };

const WORLD_W = 320;
const WORLD_H = 196;

const PEOPLE: Person[] = [
  { id: 0, zh: "苏轼", en: "Su Shi", x: 158, y: 98 },
  { id: 1, zh: "苏辙", en: "Su Zhe", x: 108, y: 112 },
  { id: 2, zh: "苏洵", en: "Su Xun", x: 86, y: 66 },
  { id: 3, zh: "欧阳修", en: "Ouyang Xiu", x: 138, y: 40 },
  { id: 4, zh: "王安石", en: "Wang Anshi", x: 64, y: 132 },
  { id: 5, zh: "司马光", en: "Sima Guang", x: 96, y: 162 },
  { id: 6, zh: "黄庭坚", en: "Huang T.", x: 222, y: 62 },
  { id: 7, zh: "秦观", en: "Qin Guan", x: 244, y: 104 },
  { id: 8, zh: "张耒", en: "Zhang Lei", x: 196, y: 138 },
  { id: 9, zh: "晁补之", en: "Chao Buzhi", x: 256, y: 146 },
  { id: 10, zh: "米芾", en: "Mi Fu", x: 274, y: 58 },
  { id: 11, zh: "曾巩", en: "Zeng Gong", x: 192, y: 34 },
  { id: 12, zh: "佛印", en: "Foyin", x: 152, y: 162 },
  { id: 13, zh: "陈季常", en: "Chen J.", x: 198, y: 172 },
];

const EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3], [3, 11],
  [0, 4], [1, 4], [4, 5], [1, 5], [0, 5],
  [0, 6], [0, 7], [0, 8], [0, 9], [6, 7], [7, 8], [8, 9],
  [6, 10], [0, 12], [0, 13], [12, 13], [8, 4],
];

const CLUES: Clue[] = [
  { id: "wutai", zh: "乌台诗案", en: "Wutai Case", nodes: [0, 1, 4, 5, 8] },
  { id: "sumen", zh: "苏门四学士", en: "Four Scholars", nodes: [0, 6, 7, 8, 9] },
  { id: "westlake", zh: "西湖唱和", en: "West Lake", nodes: [0, 12, 13] },
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function GraphCameraFrameDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 440,
  pad = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pad?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [view, setView] = useState({ k: 1, tx: 0, ty: 0 });
  const [activeClue, setActiveClue] = useState<string>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const [frameBox, setFrameBox] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  const viewRef = useRef(view);
  viewRef.current = view;
  const animIdRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{
    id: number;
    x: number;
    y: number;
    tx: number;
    ty: number;
  } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));

  const highlightNodes = useMemo(() => {
    if (selected !== null) {
      const set = new Set<number>([selected]);
      EDGES.forEach(([a, b]) => {
        if (a === selected) set.add(b);
        if (b === selected) set.add(a);
      });
      return set;
    }
    const clue = CLUES.find((c) => c.id === activeClue);
    return clue ? new Set(clue.nodes) : null;
  }, [activeClue, selected]);

  useEffect(() => {
    return () => {
      animIdRef.current++;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /** 复刻 千年人物关系图谱/src/big/view.ts 的 animateTo：三次缓出 + animId 竞态中断 */
  function animateTo(target: { k: number; tx: number; ty: number }) {
    const id = ++animIdRef.current;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (ms === 0) {
      setView(target);
      return;
    }
    const from = { ...viewRef.current };
    const t0 = performance.now();
    const step = (now: number) => {
      if (id !== animIdRef.current) return;
      const t = clamp((now - t0) / ms, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      setView({
        k: from.k + (target.k - from.k) * e,
        tx: from.tx + (target.tx - from.tx) * e,
        ty: from.ty + (target.ty - from.ty) * e,
      });
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }

  function frameIndices(ids: number[]) {
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    ids.forEach((idx) => {
      const p = PEOPLE[idx];
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    });
    const bw = Math.max(36, x1 - x0);
    const bh = Math.max(28, y1 - y0);
    setFrameBox({ x: x0 - 14, y: y0 - 14, w: bw + 28, h: bh + 28 });
    const k = clamp(
      Math.min((WORLD_W - pad * 2.6) / bw, (WORLD_H - pad * 2.6) / bh),
      0.7,
      1.68,
    );
    const tx = (WORLD_W - bw * k) / 2 - x0 * k;
    const ty = (WORLD_H - bh * k) / 2 - y0 * k + 8;
    animateTo({ k, tx, ty });
  }

  function fitAll() {
    setActiveClue("all");
    setSelected(null);
    setFrameBox(null);
    animateTo({ k: 1, tx: 0, ty: 0 });
  }

  function focusNode(idx: number) {
    const p = PEOPLE[idx];
    setSelected(idx);
    setActiveClue("node");
    setFrameBox(null);
    const k = 1.9;
    animateTo({ k, tx: WORLD_W / 2 - p.x * k, ty: WORLD_H / 2 - p.y * k });
  }

  function selectClue(clue: Clue) {
    setSelected(null);
    setActiveClue(clue.id);
    frameIndices(clue.nodes);
  }

  return (
    <div
      className="rm-gcf"
      data-craft="graph-camera-frame"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-gcf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']){background:#0E1014;color:#F4F4F5}
        .gcf-top{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .gcf-clues{display:flex;gap:.9cqw;flex-wrap:nowrap}
        .gcf-clues button,.gcf-fit{appearance:none;border:1px solid rgba(24,24,27,.16);background:rgba(255,255,255,.72);color:inherit;font-size:1.7cqw;font-weight:600;padding:.65cqw 1.6cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background 180ms ease,color 180ms ease,border-color 180ms ease}
        :is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-clues button,:is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-fit{border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
        .gcf-clues button[aria-pressed='true'],.gcf-fit[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-clues button[aria-pressed='true'],:is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-fit[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
        .gcf-stage{position:relative;flex:1;min-height:0;border-radius:1.8cqw;overflow:hidden;border:1px solid rgba(24,24,27,.12);background:#FAFAF7;cursor:grab;touch-action:none}
        :is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-stage{border-color:rgba(255,255,255,.14);background:#151820}
        .gcf-stage:active{cursor:grabbing}
        .gcf-hud{position:absolute;left:2cqw;bottom:1.8cqw;font:600 1.55cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;background:rgba(24,24,27,.82);color:#F4F4F5;padding:.55cqw 1.2cqw;border-radius:99px;pointer-events:none;z-index:2}
        :is([data-theme='dark'] .rm-gcf,.rm-gcf[data-dark='true']) .gcf-hud{background:rgba(255,255,255,.12)}
        .gcf-node{cursor:pointer}
        .gcf-foot{display:flex;align-items:center;justify-content:space-between;font:500 1.7cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.72;font-variant-numeric:tabular-nums}
      `}</style>

      <div className="gcf-top">
        <div className="gcf-clues" role="group" aria-label={lang === "zh" ? "历史线索" : "Historical clues"}>
          {CLUES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={activeClue === c.id}
              onClick={() => selectClue(c)}
            >
              {lang === "zh" ? c.zh : c.en}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="gcf-fit"
          aria-pressed={activeClue === "all"}
          onClick={fitAll}
        >
          {lang === "zh" ? "全景" : "Fit All"}
        </button>
      </div>

      <div className="gcf-stage">
        <div className="gcf-hud">
          k {view.k.toFixed(2)}× · tx {Math.round(view.tx)} · ty {Math.round(view.ty)}
        </div>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
          width="100%"
          height="100%"
          onPointerDown={(e) => {
            if ((e.target as Element).closest(".gcf-node")) return;
            animIdRef.current++;
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
              tx: viewRef.current.tx,
              ty: viewRef.current.ty,
            };
          }}
          onPointerMove={(e) => {
            const d = dragRef.current;
            const svg = svgRef.current;
            if (!d || !svg || d.id !== e.pointerId) return;
            const r = svg.getBoundingClientRect();
            const scaleX = WORLD_W / r.width;
            const scaleY = WORLD_H / r.height;
            setView((v) => ({
              ...v,
              tx: d.tx + (e.clientX - d.x) * scaleX,
              ty: d.ty + (e.clientY - d.y) * scaleY,
            }));
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerCancel={() => {
            dragRef.current = null;
          }}
        >
          <g transform={`translate(${view.tx} ${view.ty}) scale(${view.k})`}>
            {/* 极淡坐标系基准线 */}
            <line x1="0" y1={WORLD_H / 2} x2={WORLD_W} y2={WORLD_H / 2} stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.6" />
            <line x1={WORLD_W / 2} y1="0" x2={WORLD_W / 2} y2={WORLD_H} stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.6" />

            {/* 线索框选包围盒 */}
            {frameBox && (
              <rect
                x={frameBox.x}
                y={frameBox.y}
                width={frameBox.w}
                height={frameBox.h}
                rx="6"
                fill="#E0311F"
                fillOpacity="0.05"
                stroke="#E0311F"
                strokeWidth={1 / view.k}
                strokeDasharray={`${4 / view.k} ${3 / view.k}`}
              />
            )}

            {/* 关系边 */}
            {EDGES.map(([a, b], i) => {
              const pa = PEOPLE[a];
              const pb = PEOPLE[b];
              const hot =
                !highlightNodes || (highlightNodes.has(a) && highlightNodes.has(b));
              return (
                <line
                  key={i}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={hot && highlightNodes ? "#E0311F" : "currentColor"}
                  strokeOpacity={highlightNodes ? (hot ? 0.72 : 0.08) : 0.18}
                  strokeWidth={(hot && highlightNodes ? 1.2 : 0.7) / Math.sqrt(view.k)}
                />
              );
            })}

            {/* 人物节点 */}
            {PEOPLE.map((p) => {
              const activeNode = !highlightNodes || highlightNodes.has(p.id);
              const isFocus = selected === p.id || (highlightNodes && p.id === 0);
              return (
                <g
                  key={p.id}
                  className="gcf-node"
                  transform={`translate(${p.x} ${p.y})`}
                  opacity={activeNode ? 1 : 0.24}
                  onClick={(e) => {
                    e.stopPropagation();
                    focusNode(p.id);
                  }}
                >
                  <circle
                    r={isFocus ? 5.6 : 4.2}
                    fill={isFocus ? "#E0311F" : "currentColor"}
                  />
                  <text
                    y={-8.2}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize={7.8 / Math.pow(view.k, 0.25)}
                    fontWeight={isFocus ? 700 : 500}
                  >
                    {lang === "zh" ? p.zh : p.en}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="gcf-foot">
        <span>
          {lang === "zh"
            ? "拖拽平移可打断飞镜 · 点击任意人物聚焦"
            : "Drag to pan & interrupt · Click a node to focus"}
        </span>
        <span>pad {pad}px · cubic-out</span>
      </div>
    </div>
  );
}
