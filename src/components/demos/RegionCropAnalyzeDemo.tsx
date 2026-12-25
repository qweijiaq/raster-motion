"use client";
import React, { useRef, useState } from "react";

type Rect = [number, number, number, number]; // [x1, y1, x2, y2] in 0..10000

const PRESETS: Array<{ id: string; zh: string; en: string; rect: Rect }> = [
  { id: "title", zh: "标题字距", en: "Headline", rect: [600, 900, 5600, 3900] },
  { id: "focus", zh: "朱红焦标", en: "Focal Mark", rect: [7200, 800, 9450, 4800] },
  { id: "grid", zh: "数据网格", en: "Data Grid", rect: [600, 5600, 9100, 8800] },
];

const NOTES: Record<
  string,
  { zh: string[]; en: string[]; labelZh: string; labelEn: string }
> = {
  title: {
    labelZh: "标题字距区",
    labelEn: "Headline zone",
    zh: ["负字距 -0.04em 收紧视觉重心", "左对齐锚定瑞士基线网格"],
    en: ["Tight -0.04em tracking anchors mass", "Flush-left against the base grid"],
  },
  focus: {
    labelZh: "朱红焦标区",
    labelEn: "Focal mark zone",
    zh: ["单一朱红信号占比约 8%，克制醒目", "圆形孤立于浅底形成唯一第一眼"],
    en: ["Single vermilion signal (~8% area)", "Isolated dot establishes clear entry"],
  },
  grid: {
    labelZh: "数据网格区",
    labelEn: "Data grid zone",
    zh: ["三栏等宽等距，tabular-nums 纵向对齐", "仅靠发丝线与留白分层，无多余框线"],
    en: ["Equal 3-col rhythm with tabular-nums", "Separated by hairlines, zero box noise"],
  },
};

function toNorm(e: React.PointerEvent<HTMLDivElement>, el: HTMLDivElement): [number, number] {
  const r = el.getBoundingClientRect();
  const s = (v: number) => Math.min(10000, Math.max(0, Math.round(v * 10000)));
  return [s((e.clientX - r.left) / r.width), s((e.clientY - r.top) / r.height)];
}

export function RegionCropAnalyzeDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 260,
  minSize = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  minSize?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [start, setStart] = useState<[number, number]>([7200, 800]);
  const [end, setEnd] = useState<[number, number]>([9450, 4800]);
  const [dragging, setDragging] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const cropRef = useRef<HTMLDivElement>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const x1 = Math.min(start[0], end[0]);
  const y1 = Math.min(start[1], end[1]);
  const x2 = Math.max(start[0], end[0]);
  const y2 = Math.max(start[1], end[1]);
  const w = x2 - x1;
  const h = y2 - y1;
  const valid = w >= minSize && h >= minSize;

  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  const zoneKey = cy > 5500 ? "grid" : cx > 5700 ? "focus" : "title";
  const note = NOTES[zoneKey];

  function applyPreset(rect: Rect) {
    setStart([rect[0], rect[1]]);
    setEnd([rect[2], rect[3]]);
    setAnalyzed(false);
  }

  return (
    <div
      className="rm-rca"
      data-craft="region-crop-analyze"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-rca{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']){background:#111214;color:#F4F4F5}
        .rca-top{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .rca-presets{display:flex;gap:.9cqw;flex-wrap:nowrap}
        .rca-presets button{appearance:none;border:1px solid rgba(24,24,27,.16);background:rgba(255,255,255,.78);color:inherit;font-size:1.65cqw;font-weight:600;padding:.65cqw 1.6cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease,color var(--settle) ease,border-color var(--settle) ease}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-presets button{border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
        .rca-presets button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-presets button[aria-pressed='true']{background:#F4F4F5;color:#111214;border-color:#F4F4F5}
        .rca-coord{font:600 1.45cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.72;font-variant-numeric:tabular-nums;white-space:nowrap}
        .rca-canvas{position:relative;flex:1;min-height:0;border-radius:1.8cqw;overflow:hidden;border:1px solid rgba(24,24,27,.14);background:#FAFAF7;cursor:crosshair;touch-action:none}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-canvas{border-color:rgba(255,255,255,.18);background:#1A1C21}
        .rca-poster{position:absolute;inset:0;padding:4cqw 5cqw;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;z-index:1;opacity:.38}
        .rca-poster-bright{position:absolute;inset:0;padding:4cqw 5cqw;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;z-index:2;background:#FAFAF7}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-poster-bright{background:#1A1C21}
        .rca-p-top{display:flex;justify-content:space-between;align-items:flex-start;gap:4cqw}
        .rca-p-title{font-size:6cqw;font-weight:750;letter-spacing:-.045em;line-height:.98}
        .rca-p-sub{font:600 1.6cqw/1.3 ui-monospace,SFMono-Regular,monospace;opacity:.58;margin-top:1.4cqw}
        .rca-p-dot{width:14cqw;height:14cqw;border-radius:50%;background:#E0311F;flex:none}
        .rca-p-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4cqw;padding-top:2.4cqw;border-top:1px solid rgba(24,24,27,.12)}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-p-grid{border-color:rgba(255,255,255,.14)}
        .rca-p-cell{display:grid;gap:.6cqw;font-variant-numeric:tabular-nums}
        .rca-p-cell small{font:600 1.45cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.58}
        .rca-p-cell b{font-size:3.2cqw;font-weight:700;letter-spacing:-.02em}
        .rca-sel{position:absolute;pointer-events:none;border:1.5px solid #E0311F;transition:border-color 140ms ease;z-index:3}
        .rca-sel::before,.rca-sel::after{content:"";position:absolute;width:2cqw;height:2cqw;border:2px solid #E0311F}
        .rca-sel::before{left:-1.5px;top:-1.5px;border-right:0;border-bottom:0}
        .rca-sel::after{right:-1.5px;bottom:-1.5px;border-left:0;border-top:0}
        .rca-sel-tag{position:absolute;left:0;top:-3.2cqw;background:#E0311F;color:#fff;font:700 1.35cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.45cqw .9cqw;border-radius:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
        .rca-note{background:#fff;border:1px solid rgba(24,24,27,.12);border-radius:1.4cqw;padding:1.6cqw 2.2cqw;display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-note{background:#18191D;border-color:rgba(255,255,255,.14)}
        .rca-note-lines{display:grid;gap:.5cqw;font-size:1.65cqw;line-height:1.4}
        .rca-note-lines strong{color:#E0311F;font-size:1.55cqw}
        .rca-foot{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .rca-hint{font:500 1.55cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.68;font-variant-numeric:tabular-nums}
        .rca-submit{appearance:none;border:0;background:#18181B;color:#fff;font-size:1.7cqw;font-weight:650;padding:.75cqw 2.2cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease,opacity 140ms ease}
        :is([data-theme='dark'] .rm-rca,.rm-rca[data-dark='true']) .rca-submit{background:#F4F4F5;color:#111214}
        .rca-submit:disabled{opacity:.38;cursor:not-allowed}
      `}</style>

      <div className="rca-top">
        <div className="rca-presets" role="group" aria-label={lang === "zh" ? "快捷选区" : "Region presets"}>
          {PRESETS.map((p) => {
            const active =
              Math.abs(x1 - p.rect[0]) < 150 &&
              Math.abs(y1 - p.rect[1]) < 150 &&
              Math.abs(x2 - p.rect[2]) < 150 &&
              Math.abs(y2 - p.rect[3]) < 150;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyPreset(p.rect)}
              >
                {lang === "zh" ? p.zh : p.en}
              </button>
            );
          })}
        </div>
        <span className="rca-coord">
          [{x1},{y1},{x2},{y2}]
        </span>
      </div>

      <div
        ref={cropRef}
        className="rca-canvas"
        onPointerDown={(e) => {
          if (e.button !== 0 || !cropRef.current) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          const pt = toNorm(e, cropRef.current);
          setStart(pt);
          setEnd(pt);
          setDragging(true);
          setAnalyzed(false);
        }}
        onPointerMove={(e) => {
          if (!dragging || !cropRef.current) return;
          setEnd(toNorm(e, cropRef.current));
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="rca-poster">
          <div className="rca-p-top">
            <div>
              <div className="rca-p-title">
                Swiss<br />Grid 04
              </div>
              <div className="rca-p-sub">HELVETICA · 12 COL · 240ms</div>
            </div>
            <div className="rca-p-dot" />
          </div>
          <div className="rca-p-grid">
            <div className="rca-p-cell">
              <small>EASE</small>
              <b>0.22</b>
            </div>
            <div className="rca-p-cell">
              <small>SCALE</small>
              <b>0.97</b>
            </div>
            <div className="rca-p-cell">
              <small>RATIO</small>
              <b>7.4:1</b>
            </div>
          </div>
        </div>

        {(w > 0 || h > 0) && (
          <div
            className="rca-poster-bright"
            style={{
              clipPath: `inset(${y1 / 100}% ${(10000 - x2) / 100}% ${(10000 - y2) / 100}% ${x1 / 100}%)`,
            }}
          >
            <div className="rca-p-top">
              <div>
                <div className="rca-p-title">
                  Swiss<br />Grid 04
                </div>
                <div className="rca-p-sub">HELVETICA · 12 COL · 240ms</div>
              </div>
              <div className="rca-p-dot" />
            </div>
            <div className="rca-p-grid">
              <div className="rca-p-cell">
                <small>EASE</small>
                <b>0.22</b>
              </div>
              <div className="rca-p-cell">
                <small>SCALE</small>
                <b>0.97</b>
              </div>
              <div className="rca-p-cell">
                <small>RATIO</small>
                <b>7.4:1</b>
              </div>
            </div>
          </div>
        )}

        {(w > 0 || h > 0) && (
          <div
            className="rca-sel"
            style={{
              left: `${x1 / 100}%`,
              top: `${y1 / 100}%`,
              width: `${w / 100}%`,
              height: `${h / 100}%`,
            }}
          >
            {y1 > 1200 && (
              <span className="rca-sel-tag">
                {Math.round(w / 100)}% × {Math.round(h / 100)}%
              </span>
            )}
          </div>
        )}
      </div>

      {analyzed ? (
        <div className="rca-note">
          <div className="rca-note-lines">
            <strong>{lang === "zh" ? note.labelZh : note.labelEn}</strong>
            <span>{(lang === "zh" ? note.zh : note.en).join(" · ")}</span>
          </div>
          <button type="button" className="rca-submit" onClick={() => setAnalyzed(false)}>
            {lang === "zh" ? "重新框选" : "Recrop"}
          </button>
        </div>
      ) : (
        <div className="rca-foot">
          <span className="rca-hint">
            {valid
              ? lang === "zh"
                ? `拖动任意方向反拉选区 · 最小门槛 ${minSize}`
                : `Drag any direction · min ${minSize}`
              : lang === "zh"
                ? `选区过小（需 ≥ ${minSize}）`
                : `Region too small (< ${minSize})`}
          </span>
          <button
            type="button"
            className="rca-submit"
            disabled={!valid}
            onClick={() => setAnalyzed(true)}
          >
            {lang === "zh" ? "分析选区" : "Analyze Region"}
          </button>
        </div>
      )}
    </div>
  );
}
