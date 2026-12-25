"use client";
import React, { useMemo, useState } from "react";

type LampBook = {
  id: number;
  zh: string;
  en: string;
  year: number;
  noteZh: string;
  noteEn: string;
};

const BOOKS: LampBook[] = [
  { id: 1, zh: "白夜行", en: "Journey Under the Midnight Sun", year: 1999, noteZh: "在没有太阳的走廊里，两人各自举着一盏灯。", noteEn: "Two silhouettes sharing one borrowed light." },
  { id: 2, zh: "嫌疑人X的献身", en: "The Devotion of Suspect X", year: 2005, noteZh: "几何证明的终点，有时是一道温柔的误导。", noteEn: "A rigorous proof built to shelter someone." },
  { id: 3, zh: "解忧杂货店", en: "Miracles of the Namiya", year: 2012, noteZh: "卷帘门后的牛奶箱，收容跨过三十年的回信。", noteEn: "Replies folded through a quiet midnight shutter." },
  { id: 4, zh: "恶意", en: "Malice", year: 1996, noteZh: "所有的动机都写好了，只有第一页是假的。", noteEn: "Every motive aligns except the opening line." },
  { id: 5, zh: "秘密", en: "Naoko", year: 1998, noteZh: "巴士拐过山道以后，时间分成了两张桌面。", noteEn: "Two lives quietly sharing a single clock." },
  { id: 6, zh: "放学后", en: "After School", year: 1985, noteZh: "第一盏灯亮在箭道旁，那是故事最初的坐标。", noteEn: "The very first lamp beside the archery range." },
  { id: 7, zh: "信", en: "The Letters", year: 2003, noteZh: "每月寄出的信纸，总在折痕处停顿片刻。", noteEn: "Monthly letters that pause right at the fold." },
  { id: 8, zh: "幻夜", en: "Byakuyakō II", year: 2004, noteZh: "震后未亮的路灯下，灰尘还在缓缓下落。", noteEn: "Ash drifting beneath an unlit streetlamp." },
  { id: 9, zh: "流星之绊", en: "Ties of Shooting Stars", year: 2008, noteZh: "屋顶看过的那场雨，后来成了三兄妹的暗号。", noteEn: "A meteor shower kept as a private cipher." },
  { id: 10, zh: "新参者", en: "Newcomer", year: 2009, noteZh: "人形町的每家店铺，都在替一条小巷留着灯。", noteEn: "Every shopfront guards one small kindness." },
  { id: 11, zh: "祈祷落幕时", en: "The Crimes That Bind", year: 2013, noteZh: "十二座桥的名字，连成一条迟到的回家路。", noteEn: "Twelve bridges spelling out a delayed return." },
  { id: 12, zh: "沉睡的人鱼之家", en: "The House Where the Mermaid Sleeps", year: 2015, noteZh: "机器替呼吸计数，而房间仍亮着夜灯。", noteEn: "Instruments count breaths; the bedside lamp stays on." },
];

function getBook(index: number): LampBook {
  const base = BOOKS[index % BOOKS.length];
  if (index < BOOKS.length) return base;
  return {
    id: index + 1,
    zh: `${base.zh} · 卷${Math.floor(index / BOOKS.length) + 1}`,
    en: `${base.en} · Vol.${Math.floor(index / BOOKS.length) + 1}`,
    year: 1985 + ((index * 7) % 39),
    noteZh: base.noteZh,
    noteEn: base.noteEn,
  };
}

const INITIAL_LIT = [0, 1, 3, 6, 8, 10, 13, 14, 17, 20, 22, 26, 29, 34];

export function PrimeLampWallDemo({
  sceneId = "dark",
  lang = "zh",
  duration = 380,
  spread = 23,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [lit, setLit] = useState<number[]>(INITIAL_LIT);
  const [mode, setMode] = useState<"prime" | "sync">("prime");
  const [active, setActive] = useState<number>(0);
  const [ripple, setRipple] = useState<{ idx: number; seq: number } | null>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const litSet = useMemo(() => new Set(lit), [lit]);
  const book = getBook(active);
  const justLit = litSet.has(active);

  function toggleLamp(i: number) {
    setActive(i);
    if (!litSet.has(i)) {
      setLit((prev) => [...prev, i]);
      setRipple((r) => ({ idx: i, seq: (r?.seq ?? 0) + 1 }));
    } else if (active === i) {
      setLit((prev) => prev.filter((x) => x !== i));
    }
  }

  return (
    <div
      className="rm-plw"
      data-craft="prime-lamp-wall"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-plw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4.2cqw;gap:2.8cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-plw,.rm-plw[data-dark='true']){background:#0E0F12;color:#F4F4F5}
        .plw-top{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .plw-seg{display:inline-flex;padding:.45cqw;border-radius:99px;background:rgba(24,24,27,.08);gap:.4cqw}
        :is([data-theme='dark'] .rm-plw,.rm-plw[data-dark='true']) .plw-seg{background:rgba(255,255,255,.09)}
        .plw-seg button{appearance:none;border:0;background:transparent;color:inherit;font-size:1.75cqw;font-weight:600;padding:.7cqw 1.9cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease,color var(--settle) ease;font-variant-numeric:tabular-nums}
        .plw-seg button[aria-pressed='true']{background:#18181B;color:#fff}
        :is([data-theme='dark'] .rm-plw,.rm-plw[data-dark='true']) .plw-seg button[aria-pressed='true']{background:#F4F4F5;color:#0E0F12}
        .plw-count{font:600 2cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;display:flex;align-items:center;gap:1cqw}
        .plw-count em{font-style:normal;color:#E0311F}
        .plw-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(6,1fr);gap:1.5cqw;align-items:center;justify-items:center;padding:1.2cqw 4cqw}
        .plw-cell{position:relative;width:100%;height:100%;display:grid;place-items:center}
        .plw-dot{position:relative;appearance:none;border:0;padding:0;width:4.2cqw;height:4.2cqw;border-radius:50%;cursor:pointer;background:rgba(24,24,27,.14);transition:transform 160ms ease,background-color var(--settle) ease,box-shadow var(--settle) ease}
        :is([data-theme='dark'] .rm-plw,.rm-plw[data-dark='true']) .plw-dot{background:rgba(255,255,255,.12)}
        .plw-dot:hover{transform:scale(1.18)}
        .plw-dot.is-lit{background:#FFB86C;box-shadow:0 0 2.6cqw rgba(255,168,76,.62),inset 0 0 0 1px rgba(255,244,214,.75);animation:plw-breathe var(--dur,3.6s) ease-in-out var(--d,0s) infinite}
        .rm-plw[data-still='true'] .plw-dot.is-lit{animation:none}
        .plw-dot.is-active{outline:2px solid #E0311F;outline-offset:.7cqw}
        .plw-dot:focus-visible{outline:2px solid #E0311F;outline-offset:.9cqw}
        .plw-ripple{position:absolute;width:4.2cqw;height:4.2cqw;border-radius:50%;border:2px solid #E0311F;pointer-events:none;animation:plw-ring 520ms cubic-bezier(.16,1,.3,1) forwards}
        @keyframes plw-breathe{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.52;transform:scale(.88)}}
        @keyframes plw-ring{0%{transform:scale(1);opacity:.9}100%{transform:scale(2.7);opacity:0}}
        .plw-card{border-top:1px solid rgba(24,24,27,.12);padding-top:2cqw;display:flex;align-items:flex-end;justify-content:space-between;gap:2.4cqw}
        :is([data-theme='dark'] .rm-plw,.rm-plw[data-dark='true']) .plw-card{border-color:rgba(255,255,255,.12)}
        .plw-meta{display:grid;gap:.7cqw;min-width:0;flex:1}
        .plw-kicker{font:600 1.6cqw/1.2 ui-monospace,SFMono-Regular,monospace;color:#E0311F;letter-spacing:.05em;font-variant-numeric:tabular-nums}
        .plw-title{font-size:2.7cqw;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .plw-note{font-size:1.85cqw;line-height:1.45;opacity:.72;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .plw-stat{font:600 1.6cqw/1.3 ui-monospace,SFMono-Regular,monospace;opacity:.62;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
      `}</style>

      <div className="plw-top">
        <div className="plw-seg" role="group" aria-label={lang === "zh" ? "呼吸相位模式" : "Breathing phase mode"}>
          <button
            type="button"
            aria-pressed={mode === "prime"}
            onClick={() => setMode("prime")}
          >
            {lang === "zh" ? `质数错相 37/53` : `Prime 37/53`}
          </button>
          <button
            type="button"
            aria-pressed={mode === "sync"}
            onClick={() => setMode("sync")}
          >
            {lang === "zh" ? "同期齐闪 SYNC" : "Synced"}
          </button>
        </div>
        <div className="plw-count">
          <em>{lit.length}</em>
          <span>/ 36</span>
        </div>
      </div>

      <div className="plw-grid" role="group" aria-label={lang === "zh" ? "三十六盏夜窗书灯" : "36 lamp wall"}>
        {Array.from({ length: 36 }, (_, i) => {
          const isLit = litSet.has(i);
          const isActive = active === i;
          const dur =
            mode === "sync"
              ? "2.2s"
              : `${(3.2 + ((i * 37) % Math.max(1, spread)) / 10).toFixed(1)}s`;
          const delay =
            mode === "sync" ? "0s" : `-${(((i * 53) % 40) / 10).toFixed(1)}s`;
          const b = getBook(i);
          return (
            <div key={i} className="plw-cell">
              {ripple && ripple.idx === i && (
                <span key={ripple.seq} className="plw-ripple" aria-hidden="true" />
              )}
              <button
                type="button"
                className={
                  "plw-dot" + (isLit ? " is-lit" : "") + (isActive ? " is-active" : "")
                }
                style={{ "--dur": dur, "--d": delay } as React.CSSProperties}
                aria-pressed={isLit}
                aria-label={`${String(i + 1).padStart(2, "0")} · ${lang === "zh" ? b.zh : b.en}`}
                onClick={() => toggleLamp(i)}
              />
            </div>
          );
        })}
      </div>

      <div className="plw-card">
        <div className="plw-meta">
          <span className="plw-kicker">
            {String(active + 1).padStart(2, "0")} · {book.year} ·{" "}
            {justLit
              ? lang === "zh"
                ? "已点亮"
                : "LIT"
              : lang === "zh"
                ? "已熄灭"
                : "UNLIT"}
          </span>
          <div className="plw-title">
            {lang === "zh" ? `《${book.zh}》` : book.en}
          </div>
          <p className="plw-note">{lang === "zh" ? book.noteZh : book.noteEn}</p>
        </div>
        <div className="plw-stat">
          {mode === "prime" ? (
            <>
              dur {(3.2 + ((active * 37) % Math.max(1, spread)) / 10).toFixed(1)}s
              <br />
              delay -{(((active * 53) % 40) / 10).toFixed(1)}s
            </>
          ) : (
            <>
              dur 2.2s
              <br />
              delay 0.0s
            </>
          )}
        </div>
      </div>
    </div>
  );
}
