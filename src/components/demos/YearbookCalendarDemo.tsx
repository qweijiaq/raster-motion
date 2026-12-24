"use client";
import React, { useEffect, useRef, useState } from "react";

const YEARS = [2025, 2026, 2027] as const;
const SPINE_COLORS: Record<number, string> = {
  2025: "#2D3A4B",
  2026: "#C43419",
  2027: "#9E5B24",
};
const MONTHS_EN = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
const MONTHS_ZH = [
  "一月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月",
];

type FlipLeaf = {
  id: number;
  year: number;
  month: number;
  dir: 1 | -1;
};

type VolumeState = {
  year: number;
  month: number;
  dir: 1 | -1;
};

function MonthGrid({
  year,
  month,
  selectedDay,
  onSelectDay,
  spine,
  cn,
  dark,
  interactive = true,
}: {
  year: number;
  month: number;
  selectedDay: number;
  onSelectDay?: (d: number) => void;
  spine: string;
  cn: boolean;
  dark: boolean;
  interactive?: boolean;
}) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const clamped = Math.min(selectedDay, totalDays);
  const weekLabels = cn
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div
      className="yc-sheet"
      style={{
        background: dark ? "#232322" : "#FAF9F5",
        color: dark ? "#F2F0EA" : "#171716",
      }}
    >
      <div className="yc-sheet-head">
        <span className="yc-month-no" style={{ color: spine }}>
          {String(month + 1).padStart(2, "0")}
        </span>
        <span className="yc-month-name">
          {cn ? MONTHS_ZH[month] : MONTHS_EN[month]}
        </span>
        <span className="yc-year-mark">{year}</span>
      </div>
      <div className="yc-weekdays">
        {weekLabels.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div className="yc-grid">
        {Array.from({ length: firstDay }).map((_, i) => (
          <span key={"b-" + i} />
        ))}
        {Array.from({ length: totalDays }, (_, i) => {
          const day = i + 1;
          const active = day === clamped;
          return interactive ? (
            <button
              key={day}
              type="button"
              className={active ? "yc-day is-active" : "yc-day"}
              aria-pressed={active}
              onClick={(e) => {
                e.stopPropagation();
                onSelectDay?.(day);
              }}
              style={
                active
                  ? ({ "--stamp": spine } as React.CSSProperties)
                  : undefined
              }
            >
              {day}
            </button>
          ) : (
            <span
              key={day}
              className={active ? "yc-day is-active" : "yc-day"}
              style={
                active
                  ? ({ "--stamp": spine } as React.CSSProperties)
                  : undefined
              }
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function YearbookCalendarDemo({
  lang = "zh",
  sceneId = "editorial",
  duration = 560,
  depth = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "night";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  const [year, setYear] = useState<number>(2026);
  const [month, setMonth] = useState<number>(3);
  const [day, setDay] = useState<number>(18);
  const [flips, setFlips] = useState<FlipLeaf[]>([]);
  const [leavingVol, setLeavingVol] = useState<VolumeState | null>(null);
  const [volDir, setVolDir] = useState<1 | -1>(1);
  const [volTick, setVolTick] = useState(0);

  const flipId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const maxDay = new Date(year, month + 1, 0).getDate();
  const safeDay = Math.min(day, maxDay);
  const spine = SPINE_COLORS[year] ?? "#C43419";

  function switchYear(nextYear: number) {
    if (nextYear === year) return;
    const dir: 1 | -1 = nextYear > year ? 1 : -1;
    setVolDir(dir);
    setFlips([]);
    if (ms > 0) {
      setLeavingVol({ year, month, dir });
      const id = window.setTimeout(() => setLeavingVol(null), ms);
      timers.current.push(id);
    } else {
      setLeavingVol(null);
    }
    setYear(nextYear);
    setVolTick((v) => v + 1);
  }

  function flipMonth(delta: 1 | -1) {
    const prevY = year;
    const prevM = month;
    let nextM = month + delta;
    let nextY = year;
    if (nextM > 11) {
      nextM = 0;
      nextY = Math.min(2027, year + 1);
      if (nextY === year) nextM = 0;
    } else if (nextM < 0) {
      nextM = 11;
      nextY = Math.max(2025, year - 1);
      if (nextY === year) nextM = 11;
    }

    if (nextY !== prevY) {
      switchYear(nextY);
      setMonth(nextM);
      return;
    }

    if (ms > 0) {
      const id = ++flipId.current;
      const leaf: FlipLeaf =
        delta === 1
          ? { id, year: prevY, month: prevM, dir: 1 }
          : { id, year: nextY, month: nextM, dir: -1 };
      setFlips((old) => [...old.slice(-3), leaf]);
      const t = window.setTimeout(() => {
        setFlips((old) => old.filter((f) => f.id !== id));
      }, Math.round(ms * 0.92));
      timers.current.push(t);
    }
    setMonth(nextM);
  }

  const deskBg = dark ? "#151514" : "#ECEBE6";
  const deskInk = dark ? "#F4F3EE" : "#191918";
  const persp = Math.round(180 - depth * 2.5) + "cqw";

  return (
    <div
      className="rm-yc"
      data-dark={dark}
      style={
        {
          background: deskBg,
          color: deskInk,
          "--yc-ms": ms + "ms",
          "--yc-persp": persp,
          "--yc-spine": spine,
        } as React.CSSProperties
      }
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          flipMonth(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          flipMonth(-1);
        }
      }}
    >
      <style>{`
        .rm-yc{container-type:inline-size;width:100%;aspect-ratio:4/3;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:4.2cqw 5cqw 3.8cqw;user-select:none;-webkit-user-select:none;font-family:"Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-yc *{box-sizing:border-box}
        .rm-yc button{appearance:none;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}
        .yc-top{display:flex;align-items:center;justify-content:space-between;gap:2cqw;z-index:20}
        .yc-spines{display:flex;gap:1.4cqw}
        .yc-spine-btn{display:flex;align-items:center;gap:1.1cqw;padding:1cqw 2.2cqw;border-radius:.7cqw;font-size:2.55cqw;font-weight:600;letter-spacing:.02em;opacity:.62;transition:opacity 180ms ease,transform 220ms cubic-bezier(.22,1,.36,1),background-color 220ms ease}
        .yc-spine-btn:hover{opacity:.9}
        .yc-spine-btn[aria-pressed="true"]{opacity:1;background:color-mix(in srgb,currentColor 8%,transparent);transform:translateY(-.3cqw)}
        .yc-dot{width:1.4cqw;height:3.2cqw;border-radius:.35cqw;display:block}
        .yc-nav{display:flex;align-items:center;gap:1cqw}
        .yc-arrow{width:6.2cqw;height:6.2cqw;border-radius:50%;display:grid;place-items:center;font-size:3.2cqw;background:color-mix(in srgb,currentColor 7%,transparent);transition:transform 160ms cubic-bezier(.22,1,.36,1),background-color 180ms ease}
        .yc-arrow:hover{background:color-mix(in srgb,currentColor 13%,transparent)}
        .yc-arrow:active{transform:scale(.92)}
        .yc-desk{position:relative;flex:1;display:grid;place-items:center;margin:2.2cqw 0 1.4cqw}
        .yc-vol{position:relative;width:62cqw;height:46cqw;transform-origin:50% 65%}
        .yc-vol-enter-next{animation:yc-vol-in-next var(--yc-ms) cubic-bezier(.22,1,.36,1) both}
        .yc-vol-enter-prev{animation:yc-vol-in-prev var(--yc-ms) cubic-bezier(.22,1,.36,1) both}
        .yc-vol-leave{position:absolute;inset:0;margin:auto;pointer-events:none;z-index:2}
        .yc-vol-leave-next{animation:yc-vol-out-next var(--yc-ms) cubic-bezier(.32,.72,0,1) both}
        .yc-vol-leave-prev{animation:yc-vol-out-prev var(--yc-ms) cubic-bezier(.32,.72,0,1) both}
        @keyframes yc-vol-in-next{from{opacity:0;transform:translateX(38cqw) rotate(3.2deg) scale(.92)}to{opacity:1;transform:none}}
        @keyframes yc-vol-in-prev{from{opacity:0;transform:translateX(-38cqw) rotate(-3.2deg) scale(.92)}to{opacity:1;transform:none}}
        @keyframes yc-vol-out-next{from{opacity:1;transform:none}to{opacity:0;transform:translateX(-42cqw) rotate(-3.6deg) scale(.9)}}
        @keyframes yc-vol-out-prev{from{opacity:1;transform:none}to{opacity:0;transform:translateX(42cqw) rotate(3.6deg) scale(.9)}}
        .yc-thickness{position:absolute;inset:1.1cqw -.9cqw -1.2cqw .9cqw;border-radius:1.2cqw;background:var(--yc-spine);box-shadow:0 3.2cqw 5.5cqw -1.8cqw #00000055,0 .8cqw 1.4cqw -.4cqw #00000028}
        .yc-stack-edge{position:absolute;inset:.5cqw -.35cqw -.55cqw .35cqw;border-radius:1.1cqw;background:linear-gradient(180deg,#d8d4ca,#efece5);border:1px solid #00000018}
        .rm-yc[data-dark="true"] .yc-stack-edge{background:linear-gradient(180deg,#3b3a38,#2b2a28);border-color:#ffffff14}
        .yc-book{position:relative;width:100%;height:100%;perspective:var(--yc-persp);z-index:3}
        .yc-rings{position:absolute;top:-1.9cqw;left:5cqw;right:5cqw;display:flex;justify-content:space-between;z-index:30;pointer-events:none}
        .yc-ring{width:1.4cqw;height:4.2cqw;border-radius:1cqw;background:linear-gradient(90deg,#1a1a1a,#6a6a6a 42%,#1a1a1a);box-shadow:0 .4cqw .6cqw #0004}
        .yc-sheet{position:absolute;inset:0;border-radius:1cqw;padding:4cqw 4.2cqw 2.4cqw;display:flex;flex-direction:column;border:1px solid #00000014;box-shadow:0 .4cqw 1.2cqw #00000012;overflow:hidden}
        .rm-yc[data-dark="true"] .yc-sheet{border-color:#ffffff14}
        .yc-sheet-head{display:flex;align-items:baseline;gap:1.8cqw;border-bottom:1.5px solid currentColor;padding-bottom:1.2cqw;margin-bottom:1.4cqw}
        .yc-month-no{font-size:6.4cqw;font-weight:700;letter-spacing:-.05em;line-height:.9}
        .yc-month-name{font-size:3.2cqw;font-weight:600;letter-spacing:.08em}
        .yc-year-mark{margin-left:auto;font-size:2.4cqw;opacity:.55;font-weight:500}
        .yc-weekdays{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:2cqw;opacity:.55;margin-bottom:.7cqw;font-weight:600}
        .yc-grid{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:1fr;flex:1;align-items:center;justify-items:center}
        .yc-day{width:5.4cqw;height:4.2cqw;border-radius:50%;display:grid;place-items:center;font-size:2.35cqw;font-weight:500;position:relative;transition:background-color 160ms ease,color 160ms ease}
        button.yc-day:hover{background:color-mix(in srgb,currentColor 9%,transparent)}
        .yc-day.is-active{color:#fff;font-weight:700;background:var(--stamp);animation:yc-stamp 280ms cubic-bezier(.34,1.45,.64,1) both}
        @keyframes yc-stamp{from{transform:scale(1.26)}to{transform:scale(1)}}
        .yc-leaf{position:absolute;inset:0;transform-origin:50% 0%;transform-style:preserve-3d;pointer-events:none;z-index:12}
        .yc-leaf-fwd{animation:yc-flip-fwd calc(var(--yc-ms)*.92) cubic-bezier(.32,.08,.22,1) forwards}
        .yc-leaf-bwd{animation:yc-flip-bwd calc(var(--yc-ms)*.92) cubic-bezier(.22,1,.36,1) forwards}
        @keyframes yc-flip-fwd{
          0%{transform:rotateX(0deg);filter:brightness(1)}
          45%{filter:brightness(.86)}
          100%{transform:rotateX(-168deg);filter:brightness(.76)}
        }
        @keyframes yc-flip-bwd{
          0%{transform:rotateX(-168deg);filter:brightness(.76)}
          55%{filter:brightness(.88)}
          100%{transform:rotateX(0deg);filter:brightness(1)}
        }
        .yc-face-front{position:absolute;inset:0;backface-visibility:hidden}
        .yc-face-back{position:absolute;inset:0;backface-visibility:hidden;transform:rotateX(180deg);border-radius:1cqw;background:linear-gradient(180deg,#e4dfd3,#f2eee6);border:1px solid #00000018}
        .rm-yc[data-dark="true"] .yc-face-back{background:linear-gradient(180deg,#2c2b29,#1e1d1c);border-color:#ffffff12}
        .yc-foot{display:flex;align-items:center;justify-content:space-between;font-size:2.35cqw;opacity:.74;z-index:20}
        .yc-foot strong{font-weight:650;color:var(--yc-spine)}
        @media(prefers-reduced-motion:reduce){.rm-yc *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="yc-top">
        <div className="yc-spines" role="group" aria-label={cn ? "年份册" : "Year volumes"}>
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              className="yc-spine-btn"
              aria-pressed={year === y}
              onClick={() => switchYear(y)}
            >
              <span className="yc-dot" style={{ background: SPINE_COLORS[y] }} />
              {y}
            </button>
          ))}
        </div>
        <div className="yc-nav">
          <button
            type="button"
            className="yc-arrow"
            aria-label={cn ? "上个月" : "Previous month"}
            onClick={() => flipMonth(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="yc-arrow"
            aria-label={cn ? "下个月" : "Next month"}
            onClick={() => flipMonth(1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="yc-desk">
        {leavingVol && (
          <div
            className={
              "yc-vol yc-vol-leave " +
              (leavingVol.dir === 1 ? "yc-vol-leave-next" : "yc-vol-leave-prev")
            }
            aria-hidden
          >
            <div
              className="yc-thickness"
              style={{ background: SPINE_COLORS[leavingVol.year] }}
            />
            <div className="yc-stack-edge" />
            <div className="yc-book">
              <MonthGrid
                year={leavingVol.year}
                month={leavingVol.month}
                selectedDay={safeDay}
                spine={SPINE_COLORS[leavingVol.year]}
                cn={cn}
                dark={dark}
                interactive={false}
              />
            </div>
          </div>
        )}

        <div
          key={year + "-" + volTick}
          className={
            "yc-vol " +
            (volTick > 0
              ? volDir === 1
                ? "yc-vol-enter-next"
                : "yc-vol-enter-prev"
              : "")
          }
        >
          <div className="yc-thickness" />
          <div className="yc-stack-edge" />
          <div className="yc-book">
            <div className="yc-rings" aria-hidden>
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="yc-ring" />
              ))}
            </div>
            <MonthGrid
              year={year}
              month={month}
              selectedDay={safeDay}
              onSelectDay={setDay}
              spine={spine}
              cn={cn}
              dark={dark}
            />
            {flips.map((leaf) => (
              <div
                key={leaf.id}
                className={
                  "yc-leaf " + (leaf.dir === 1 ? "yc-leaf-fwd" : "yc-leaf-bwd")
                }
                aria-hidden
              >
                <div className="yc-face-front">
                  <MonthGrid
                    year={leaf.year}
                    month={leaf.month}
                    selectedDay={safeDay}
                    spine={SPINE_COLORS[leaf.year]}
                    cn={cn}
                    dark={dark}
                    interactive={false}
                  />
                </div>
                <div className="yc-face-back" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="yc-foot">
        <span>{cn ? "切年换册 · 切月翻页 · 点击盖章" : "Volume per year · Page per month"}</span>
        <strong aria-live="polite">
          {year} · {String(month + 1).padStart(2, "0")} ·{" "}
          {String(safeDay).padStart(2, "0")}
        </strong>
      </div>
    </div>
  );
}
