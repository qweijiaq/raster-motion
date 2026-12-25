"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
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
const YEARS = [2026, 2027, 2028] as const;

type CalendarCell = {
  day: number;
  offset: -1 | 0 | 1;
};

function buildCells(year: number, month: number): CalendarCell[] {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  const cells: CalendarCell[] = [];

  for (let i = firstWeekday - 1; i >= 0; i--) {
    cells.push({ day: prevDays - i, offset: -1 });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, offset: 0 });
  }
  const remainder = cells.length % 7 === 0 ? 0 : 7 - (cells.length % 7);
  for (let d = 1; d <= remainder; d++) {
    cells.push({ day: d, offset: 1 });
  }
  // Keep consistent 5 or 6 row height for crisp pad geometry
  while (cells.length < 35) {
    cells.push({
      day: cells.length - (firstWeekday + daysInMonth) + 1,
      offset: 1,
    });
  }
  return cells;
}

function shiftYM(year: number, month: number, delta: number) {
  let m = month + delta;
  let y = year;
  while (m > 11) {
    m -= 12;
    y += 1;
  }
  while (m < 0) {
    m += 12;
    y -= 1;
  }
  return { year: y, month: m };
}

function eventColor(year: number, month: number, day: number): string | null {
  const key = (year * 13 + month * 7 + day) % 29;
  if (day === 2 && month % 2 === 0) return "#18181B";
  if (day === 6 && month % 3 === 0) return "#2563EB";
  if (day === 18) return "#16A34A";
  if (day === 21) return "#E11D48";
  if (day === 24 && month % 2 === 0) return "#0284C7";
  if (key === 5) return "#EA580C";
  return null;
}

function MonthSheet({
  year,
  month,
  selectedDay,
  onSelectDay,
  onPrev,
  onNext,
  onCycleYear,
  cn,
  dark,
  interactive = true,
}: {
  year: number;
  month: number;
  selectedDay: number;
  onSelectDay?: (d: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onCycleYear?: () => void;
  cn: boolean;
  dark: boolean;
  interactive?: boolean;
}) {
  const cells = buildCells(year, month);
  const rows = Math.ceil(cells.length / 7);
  const weekdays = cn
    ? ["一", "二", "三", "四", "五", "六", "日"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div
      className="yc2-sheet"
      style={{
        background: dark ? "#1E1E20" : "#FFFFFF",
        color: dark ? "#F4F4F5" : "#18181B",
      }}
    >
      <div className="yc2-head">
        <div className="yc2-title-group">
          <span className="yc2-month">
            {cn ? MONTHS_ZH[month] : MONTHS_EN[month]}
          </span>
          {interactive ? (
            <button
              type="button"
              className="yc2-year-btn"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onCycleYear?.();
              }}
              aria-label={
                cn ? `切换年份，当前 ${year}` : `Switch year, current ${year}`
              }
            >
              {year}
            </button>
          ) : (
            <span className="yc2-year-btn">{year}</span>
          )}
        </div>

        <div className="yc2-arrows">
          {interactive ? (
            <>
              <button
                type="button"
                className="yc2-chev"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev?.();
                }}
                aria-label={cn ? "上个月" : "Previous month"}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 3.5L5.5 8 10 12.5" />
                </svg>
              </button>
              <button
                type="button"
                className="yc2-chev"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onNext?.();
                }}
                aria-label={cn ? "下个月" : "Next month"}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3.5L10.5 8 6 12.5" />
                </svg>
              </button>
            </>
          ) : (
            <>
              <span className="yc2-chev">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 3.5L5.5 8 10 12.5" />
                </svg>
              </span>
              <span className="yc2-chev">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3.5L10.5 8 6 12.5" />
                </svg>
              </span>
            </>
          )}
        </div>
      </div>

      <div className="yc2-weekdays">
        {weekdays.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div
        className="yc2-grid"
        style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
      >
        {cells.map((cell, i) => {
          const isCurrent = cell.offset === 0;
          const isSelected =
            isCurrent &&
            cell.day ===
              Math.min(selectedDay, new Date(year, month + 1, 0).getDate());
          const marker = isCurrent ? eventColor(year, month, cell.day) : null;
          return interactive && isCurrent ? (
            <button
              key={i}
              type="button"
              className={isSelected ? "yc2-day is-selected" : "yc2-day"}
              aria-pressed={isSelected}
              tabIndex={isSelected ? 0 : -1}
              aria-label={
                cn
                  ? month + 1 + "月" + cell.day + "日"
                  : MONTHS_EN[month] + " " + cell.day
              }
              onKeyDown={(e) => {
                const delta: Record<string, number> = {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowDown: 7,
                  ArrowUp: -7,
                  Home: 1 - cell.day,
                  End: 31,
                };
                if (!Object.hasOwn(delta, e.key)) return;
                e.preventDefault();
                e.stopPropagation();
                const day = Math.min(
                  new Date(year, month + 1, 0).getDate(),
                  Math.max(1, cell.day + delta[e.key]),
                );
                onSelectDay?.(day);
                e.currentTarget.parentElement
                  ?.querySelectorAll("button")
                  [day - 1]?.focus({ preventScroll: true });
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectDay?.(cell.day);
              }}
            >
              <span>{cell.day}</span>
              {marker && !isSelected && (
                <i
                  className="yc2-dot"
                  style={{ background: marker }}
                  aria-hidden
                />
              )}
            </button>
          ) : (
            <span
              key={i}
              className={
                isSelected
                  ? "yc2-day is-selected"
                  : isCurrent
                    ? "yc2-day"
                    : "yc2-day is-muted"
              }
            >
              <span>{cell.day}</span>
              {marker && !isSelected && (
                <i
                  className="yc2-dot"
                  style={{ background: marker }}
                  aria-hidden
                />
              )}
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
  const ms = reducedMotion
    ? 0
    : Math.max(180, Math.round(duration / speedScale));

  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0); // January
  const [selectedDay, setSelectedDay] = useState(14);

  // Active peel state: when curl is active, we render `frontYM` curling off `underYM`
  const [peel, setPeel] = useState<{
    front: { year: number; month: number };
    under: { year: number; month: number };
    target: { year: number; month: number };
  } | null>(null);
  const [curl, setCurl] = useState(0); // 0 = flat, 1 = completely rolled past top rings
  const [tilt, setTilt] = useState(0); // subtle deg tilt tracking pointer X

  // Volume swap (year change)
  const [volTick, setVolTick] = useState(0);
  const [volOut, setVolOut] = useState<{
    year: number;
    month: number;
    dir: 1 | -1;
  } | null>(null);

  const rafRef = useRef(0);
  const volTimer = useRef(0);
  const curlRef = useRef(0);
  const tiltRef = useRef(0);
  const padRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startY: number;
    startX: number;
    lastY: number;
    lastT: number;
    velocity: number;
    mode: "next" | "prev";
  } | null>(null);

  curlRef.current = curl;
  tiltRef.current = tilt;

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(volTimer.current);
    };
  }, []);

  const stopAnim = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
  }, []);

  const animateCurl = useCallback(
    (
      fromP: number,
      toP: number,
      fromTilt: number,
      onDone: () => void,
      customMs?: number,
    ) => {
      stopAnim();
      const totalMs = reducedMotion ? 0 : (customMs ?? ms);
      if (totalMs <= 0 || Math.abs(toP - fromP) < 0.002) {
        setCurl(toP);
        setTilt(0);
        onDone();
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const raw = Math.min(1, (now - start) / totalMs);
        // Smooth damped roll feel
        const eased =
          toP === 0
            ? 1 - Math.pow(1 - raw, 3.2) // gentle settle onto stack
            : 1 - Math.pow(1 - raw, 2.6);
        setCurl(fromP + (toP - fromP) * eased);
        setTilt(fromTilt * (1 - eased));
        if (raw < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          onDone();
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [ms, reducedMotion, stopAnim],
  );

  const flipNext = useCallback(() => {
    stopAnim();
    const base = peel ? peel.target : { year, month };
    const next = shiftYM(base.year, base.month, 1);
    if (reducedMotion) {
      setYear(next.year);
      setMonth(next.month);
      setPeel(null);
      setCurl(0);
      setTilt(0);
      return;
    }
    setPeel({ front: base, under: next, target: next });
    setCurl(0.02);
    animateCurl(
      0.02,
      1,
      -1.1,
      () => {
        setYear(next.year);
        setMonth(next.month);
        setPeel(null);
        setCurl(0);
        setTilt(0);
      },
      ms,
    );
  }, [animateCurl, month, ms, peel, reducedMotion, stopAnim, year]);

  const flipPrev = useCallback(() => {
    stopAnim();
    const base = peel ? peel.target : { year, month };
    const prev = shiftYM(base.year, base.month, -1);
    if (reducedMotion) {
      setYear(prev.year);
      setMonth(prev.month);
      setPeel(null);
      setCurl(0);
      setTilt(0);
      return;
    }
    setPeel({ front: prev, under: base, target: prev });
    setCurl(0.98);
    animateCurl(
      0.98,
      0,
      0.9,
      () => {
        setYear(prev.year);
        setMonth(prev.month);
        setPeel(null);
        setCurl(0);
        setTilt(0);
      },
      ms,
    );
  }, [animateCurl, month, ms, peel, reducedMotion, stopAnim, year]);

  const restoreFocus = useRef("");
  React.useLayoutEffect(() => {
    const target = restoreFocus.current;
    restoreFocus.current = "";
    if (!target || padRef.current?.closest("[inert],.guide-preview")) return;
    padRef.current
      ?.querySelector<HTMLButtonElement>(target)
      ?.focus({ preventScroll: true });
  }, [year]);
  const switchYear = useCallback(
    (nextYear: number) => {
      if (nextYear === year) return;
      stopAnim();
      setPeel(null);
      setCurl(0);
      setTilt(0);
      const dir: 1 | -1 = nextYear > year ? 1 : -1;
      if (!reducedMotion) {
        setVolOut({ year, month, dir });
        window.clearTimeout(volTimer.current);
        volTimer.current = window.setTimeout(() => setVolOut(null), ms + 40);
      }
      if (
        padRef.current?.querySelector("button.yc2-year-btn") ===
        document.activeElement
      )
        restoreFocus.current = "button.yc2-year-btn";
      setYear(nextYear);
      setVolTick((t) => t + 1);
    },
    [month, ms, reducedMotion, stopAnim, year],
  );

  const cycleYear = useCallback(() => {
    const idx = YEARS.indexOf(year as (typeof YEARS)[number]);
    const next = YEARS[(idx + 1) % YEARS.length];
    switchYear(next);
  }, [switchYear, year]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || reducedMotion || (e.isTrusted && !e.isPrimary))
      return;
    if ((e.target as HTMLElement).closest(".yc2-head button")) return;
    stopAnim();
    const pad = padRef.current;
    if (!pad) return;
    const next = shiftYM(year, month, 1);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
      mode: "next",
    };
    setPeel(
      (old) => old ?? { front: { year, month }, under: next, target: next },
    );
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    const pad = padRef.current;
    if (!d || !d.active || !pad || e.pointerId !== d.pointerId) return;
    const dy = d.startY - e.clientY;
    if (dy > 5 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      if (e.isTrusted && e.currentTarget.isConnected)
        e.currentTarget.setPointerCapture(e.pointerId);
    }
    const rect = pad.getBoundingClientRect();
    const travel = Math.max(120, rect.height * 0.88);
    const p = Math.max(0, Math.min(1, dy / travel));

    const now = performance.now();
    const dt = Math.max(8, now - d.lastT);
    d.velocity = (d.lastY - e.clientY) / dt; // px/ms upward
    d.lastY = e.clientY;
    d.lastT = now;

    // Subtle pointer-driven horizontal tilt (matches real paper corner lift)
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const rollTilt = Math.max(
      -2.8,
      Math.min(2.8, -relX * 5.2 * Math.sin(p * Math.PI)),
    );

    setCurl(p);
    setTilt(rollTilt);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || e.pointerId !== d.pointerId) return;
    d.active = false;
    const p = curlRef.current;
    const t = tiltRef.current;
    if (p < 0.04) {
      setPeel(null);
      setCurl(0);
      setTilt(0);
      dragRef.current = null;
      return;
    }
    const shouldCommit =
      e.type !== "pointercancel" && (p >= 0.42 || d.velocity > 0.45);
    const next = shiftYM(year, month, 1);

    if (shouldCommit) {
      const remMs = Math.max(180, Math.round((1 - p) * ms * 0.95));
      animateCurl(
        p,
        1,
        t,
        () => {
          setYear(next.year);
          setMonth(next.month);
          setPeel(null);
          setCurl(0);
          setTilt(0);
        },
        remMs,
      );
    } else {
      const remMs = Math.max(160, Math.round(Math.max(0.28, p) * ms * 0.85));
      animateCurl(
        p,
        0,
        t,
        () => {
          setPeel(null);
          setCurl(0);
          setTilt(0);
        },
        remMs,
      );
    }
    dragRef.current = null;
  };

  // Curl geometry (cylindrical paper roll rising smoothly from bottom to top rings)
  const isPeeling = !!peel && curl > 0.001;
  const frontYM = peel ? peel.front : { year, month };
  const underYM = peel ? peel.under : { year, month };
  const cutPct = curl * 100; // clipped from bottom of front sheet
  const sinP = Math.sin(curl * Math.PI);
  const depthScale = 0.72 + (depth / 32) * 0.52;
  const rollHeightCqw = (2.2 + sinP * 11.2 * depthScale).toFixed(2);
  const rollBottomPct = Math.min(97, cutPct);
  const castOpacity = (0.06 + sinP * 0.2).toFixed(3);
  const creaseShade = (sinP * 0.09).toFixed(3);

  return (
    <div
      className="rm-yc2"
      data-craft="yearbook-calendar"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--yc2-ms": ms + "ms" } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          flipNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          flipPrev();
        }
      }}
    >
      <style>{`
        .rm-yc2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw 8cqw 5.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-yc2[data-dark="true"]{background:#111112;color:#F4F4F5}
        .rm-yc2 *{box-sizing:border-box}
        .yc2-stage{position:relative;width:66cqw;height:59cqw}
        .yc2-stack-wrap{position:relative;width:100%;height:100%}
        .yc2-vol-in{animation:yc2-in var(--yc2-ms) var(--settle) both}
        .yc2-vol-out{position:absolute;inset:0;pointer-events:none;z-index:1;animation:yc2-out var(--yc2-ms) cubic-bezier(.32,.72,0,1) both}
        @keyframes yc2-in{from{opacity:0;transform:translateX(14cqw) scale(.96)}to{opacity:1;transform:none}}
        @keyframes yc2-out{from{opacity:1;transform:none}to{opacity:0;transform:translateX(-16cqw) scale(.94)}}
        .yc2-edge{position:absolute;border-radius:3.6cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.045);box-shadow:0 .6cqw 1.6cqw -0.6cqw rgba(0,0,0,.08)}
        :is(.rm-yc2[data-dark="true"],[data-theme="dark"] .rm-yc2) .yc2-edge{background:#1B1B1D;border-color:rgba(255,255,255,.06);box-shadow:0 .8cqw 2cqw -0.6cqw rgba(0,0,0,.4)}
        .yc2-edge-3{inset:1.9cqw 2.4cqw -1.8cqw 2.4cqw;opacity:.85}
        .yc2-edge-2{inset:1.3cqw 1.5cqw -1.1cqw 1.5cqw;opacity:.92}
        .yc2-edge-1{inset:.7cqw .7cqw -.5cqw .7cqw;opacity:.97}
        .yc2-pad{position:relative;width:100%;height:100%;border-radius:3.6cqw;overflow:hidden;box-shadow:0 2.2cqw 5cqw -1.6cqw rgba(0,0,0,.14),0 .4cqw 1.2cqw rgba(0,0,0,.05);cursor:grab;touch-action:none;z-index:3}
        .yc2-pad:active{cursor:grabbing}
        .rm-yc2[data-dark="true"] .yc2-pad{border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5.5cqw -1.4cqw rgba(0,0,0,.55)}
        .yc2-rings{position:absolute;top:-2.1cqw;left:4.2cqw;right:4.2cqw;display:flex;justify-content:space-between;z-index:30;pointer-events:none}
        .yc2-ring-slot{position:relative;display:flex;flex-direction:column;align-items:center}
        .yc2-ring-metal{width:1.1cqw;height:4.3cqw;border-radius:99px;background:linear-gradient(90deg,#A8A8AE 0%,#FFFFFF 38%,#D4D4D8 68%,#8E8E93 100%);box-shadow:.18cqw .4cqw .65cqw rgba(0,0,0,.22)}
        .rm-yc2[data-dark="true"] .yc2-ring-metal{background:linear-gradient(90deg,#48484A 0%,#D1D1D6 38%,#787880 68%,#2C2C2E 100%)}
        .yc2-punch{width:1.65cqw;height:1.1cqw;border-radius:99px;background:#D4D4D8;box-shadow:inset 0 .2cqw .35cqw rgba(0,0,0,.24);margin-top:-.65cqw;z-index:-1}
        .rm-yc2[data-dark="true"] .yc2-punch{background:#0E0E10;box-shadow:inset 0 .2cqw .4cqw rgba(0,0,0,.6)}
        .yc2-layer{position:absolute;inset:0;border-radius:3.6cqw;overflow:hidden}
        .yc2-sheet{width:100%;height:100%;padding:4.7cqw 4.2cqw 2.5cqw;display:flex;flex-direction:column}
        .yc2-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:1cqw}
        .yc2-title-group{display:flex;align-items:baseline;gap:1.5cqw}
        .yc2-month{font-size:3.55cqw;font-weight:650;letter-spacing:-.028em}
        .yc2-year-btn{appearance:none;min-height:7.45cqw;border:0;background:none;padding:0;font:inherit;font-size:3.45cqw;font-weight:500;color:var(--sub);cursor:pointer;transition:color 160ms ease}
        .yc2-year-btn:hover{color:#18181B}
        .rm-yc2[data-dark="true"] .yc2-year-btn:hover{color:#FFFFFF}
        .yc2-arrows{display:flex;align-items:center;gap:1.2cqw}
        .yc2-chev{appearance:none;border:0;background:none;color:inherit;opacity:.68;width:7.45cqw;height:7.45cqw;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0;transition:opacity 160ms ease,background-color 160ms ease,transform 150ms var(--settle)}
        .yc2-chev svg{width:3.2cqw;height:3.2cqw}
        .yc2-chev:hover{opacity:.95;background:rgba(128,128,128,.12)}
        .yc2-chev:active{transform:scale(.9)}
        .yc2-weekdays{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:2.65cqw;font-weight:500;color:var(--sub);margin-bottom:.6cqw}
        .yc2-grid{display:grid;grid-template-columns:repeat(7,1fr);flex:1;align-items:center;justify-items:center;row-gap:.4cqw}
        .yc2-day{appearance:none;border:0;background:none;color:inherit;font:inherit;width:100%;height:100%;min-height:0;min-width:0;z-index:0;isolation:isolate;border-radius:50%;display:grid;place-items:center;position:relative;font-size:3.1cqw;font-weight:520;cursor:pointer;padding:0 0 .35cqw;transition:background-color 150ms ease,color 150ms ease,transform 180ms cubic-bezier(.34,1.35,.64,1)}
        .yc2-day:hover{background:rgba(128,128,128,.1)}
        .yc2-day.is-muted{color:#C7C7CC;cursor:default}
        .rm-yc2[data-dark="true"] .yc2-day.is-muted{color:#48484A}
        .yc2-day.is-muted:hover{background:none}
        .yc2-day.is-selected{background:transparent;color:#FFFFFF;font-weight:600;padding:0}.yc2-day.is-selected::before{content:"";position:absolute;width:5.6cqw;aspect-ratio:1;border-radius:50%;z-index:-1;background:var(--ink)}
        .rm-yc2[data-dark="true"] .yc2-day.is-selected{background:transparent;color:#18181B}
        .yc2-dot{position:absolute;bottom:.26cqw;width:.72cqw;height:.72cqw;border-radius:50%;pointer-events:none}
        .yc2-crease-shadow{position:absolute;left:0;right:0;bottom:0;height:14cqw;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(0,0,0,var(--crease,0)))}
        .yc2-under-shadow{position:absolute;left:-4%;right:-4%;pointer-events:none;border-radius:50%;filter:blur(1.4cqw);background:rgba(0,0,0,var(--cast,0));z-index:12}
        .yc2-roll{position:absolute;left:-2.5%;right:-2.5%;pointer-events:none;border-radius:1.4cqw;z-index:18;transform-origin:50% 50%;background:linear-gradient(180deg,#F7F7F8 0%,#FFFFFF 22%,#F4F4F5 54%,#DFDFE4 84%,#C8C8CE 100%);box-shadow:0 1.4cqw 2.4cqw -0.6cqw rgba(0,0,0,.22),0 .3cqw .6cqw rgba(0,0,0,.09),inset 0 .25cqw .4cqw rgba(255,255,255,.95)}
        .rm-yc2[data-dark="true"] .yc2-roll{background:linear-gradient(180deg,#2C2C2E 0%,#3A3A3D 22%,#262628 56%,#1A1A1C 86%,#0E0E10 100%);box-shadow:0 1.6cqw 2.8cqw -0.6cqw rgba(0,0,0,.62),inset 0 .25cqw .4cqw rgba(255,255,255,.16)}
        @media(prefers-reduced-motion:reduce){.rm-yc2 *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="yc2-stage">
        {volOut && (
          <div className="yc2-vol-out" aria-hidden>
            <div className="yc2-edge yc2-edge-3" />
            <div className="yc2-edge yc2-edge-2" />
            <div className="yc2-edge yc2-edge-1" />
            <div className="yc2-pad">
              <MonthSheet
                year={volOut.year}
                month={volOut.month}
                selectedDay={selectedDay}
                cn={cn}
                dark={dark}
                interactive={false}
              />
            </div>
          </div>
        )}

        <div
          key={volTick}
          className={
            volTick > 0 ? "yc2-stack-wrap yc2-vol-in" : "yc2-stack-wrap"
          }
        >
          <div className="yc2-edge yc2-edge-3" aria-hidden />
          <div className="yc2-edge yc2-edge-2" aria-hidden />
          <div className="yc2-edge yc2-edge-1" aria-hidden />

          <div className="yc2-rings" aria-hidden>
            {Array.from({ length: 11 }).map((_, i) => (
              <div className="yc2-ring-slot" key={i}>
                <i className="yc2-ring-metal" />
                <i className="yc2-punch" />
              </div>
            ))}
          </div>

          <div
            ref={padRef}
            className="yc2-pad"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          >
            {/* Revealed underlying next month during curl */}
            <div className="yc2-layer" aria-hidden inert>
              <MonthSheet
                year={underYM.year}
                month={underYM.month}
                selectedDay={selectedDay}
                onSelectDay={setSelectedDay}
                onPrev={flipPrev}
                onNext={flipNext}
                onCycleYear={cycleYear}
                cn={cn}
                dark={dark}
                interactive={false}
              />
            </div>

            {/* Active front month page clipped by rising cylindrical roll */}
            <div
              className="yc2-layer"
              style={
                isPeeling
                  ? {
                      clipPath: `inset(0 0 ${cutPct.toFixed(2)}% 0)`,
                      zIndex: 8,
                    }
                  : { zIndex: 8 }
              }
            >
              <MonthSheet
                year={frontYM.year}
                month={frontYM.month}
                selectedDay={selectedDay}
                onSelectDay={setSelectedDay}
                onPrev={flipPrev}
                onNext={flipNext}
                onCycleYear={cycleYear}
                cn={cn}
                dark={dark}
                interactive
              />
              {isPeeling && (
                <div
                  className="yc2-crease-shadow"
                  style={
                    {
                      bottom: `${cutPct.toFixed(2)}%`,
                      "--crease": creaseShade,
                    } as React.CSSProperties
                  }
                />
              )}
            </div>

            {/* Moving cast shadow + cylindrical rolled paper back */}
            {isPeeling && (
              <>
                <div
                  className="yc2-under-shadow"
                  style={
                    {
                      bottom: `calc(${rollBottomPct.toFixed(2)}% - ${rollHeightCqw}cqw * 0.42)`,
                      height: `calc(${rollHeightCqw}cqw * 0.95)`,
                      transform: `rotate(${tilt.toFixed(2)}deg)`,
                      "--cast": castOpacity,
                    } as React.CSSProperties
                  }
                  aria-hidden
                />
                <div
                  className="yc2-roll"
                  style={{
                    bottom: `calc(${rollBottomPct.toFixed(2)}% - 1.1cqw)`,
                    height: `${rollHeightCqw}cqw`,
                    transform: `rotate(${tilt.toFixed(2)}deg)`,
                  }}
                  aria-hidden
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
