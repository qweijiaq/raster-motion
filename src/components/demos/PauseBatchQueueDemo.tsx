"use client";
import React, { useEffect, useState } from "react";

const TOTAL = 12;

export function PauseBatchQueueDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  useEffect(() => {
    if (!running || done >= TOTAL) return;
    const id = window.setInterval(() => {
      setDone((d) => {
        if (d + 1 >= TOTAL) {
          setRunning(false);
          return TOTAL;
        }
        return d + 1;
      });
    }, 300);
    return () => window.clearInterval(id);
  }, [running, done]);

  const pct = (done / TOTAL) * 100;
  const rows = [
    { name: "poster-01.svg", size: "1.4 MB", finished: done >= 4 },
    { name: "type-proof.pdf", size: "4.2 MB", finished: done >= 8 },
    { name: "gallery-export.zip", size: "18.6 MB", finished: done >= 12 },
  ];

  function toggle() {
    if (done >= TOTAL) {
      setDone(0);
      setRunning(true);
      return;
    }
    setRunning((v) => !v);
  }

  return (
    <div
      className="rm-pbq"
      data-craft="pause-batch-queue"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={running ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-pbq{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']){background:#111113;color:#F4F4F5}
        .pbq-card{width:68cqw;padding:3.4cqw 3.8cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:1.8cqw}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']) .pbq-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .pbq-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:1.2cqw;border-bottom:1px solid rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']) .pbq-head{border-color:rgba(255,255,255,.09)}
        .pbq-head small{font:650 1.55cqw ui-monospace,monospace;letter-spacing:.06em;color:#71717A}
        .pbq-status{font:700 1.45cqw ui-monospace,monospace;padding:.35cqw 1.3cqw;border-radius:99px;transition:all var(--ms) ease}
        .pbq-row{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:1.8cqw;padding:1.4cqw 1.8cqw;border-radius:1.1cqw;background:rgba(24,24,27,.035);font-size:1.85cqw;transition:opacity var(--ms) ease}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']) .pbq-row{background:rgba(255,255,255,.05)}
        .pbq-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;transition:background var(--ms) ease}
        .pbq-row small{font:550 1.45cqw ui-monospace,monospace;color:#71717A}
        .pbq-bar{height:.95cqw;border-radius:99px;background:rgba(24,24,27,.08);overflow:hidden}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']) .pbq-bar{background:rgba(255,255,255,.1)}
        .pbq-bar i{display:block;height:100%;border-radius:inherit;transition:background var(--ms) ease,width 220ms cubic-bezier(.22,1,.36,1)}
        .pbq-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-pbq,.rm-pbq[data-dark='true']) .pbq-btn{background:#F4F4F5;color:#111113}
        .pbq-btn[aria-pressed='true']{background:#E0311F;color:#fff}
        .pbq-btn:active{transform:scale(.95)}
      `}</style>

      <section className="pbq-card" aria-label={lang === "zh" ? "批量导出队列" : "Batch queue"}>
        <div className="pbq-head">
          <small>EXPORT QUEUE · {done} / {TOTAL}</small>
          <span
            className="pbq-status"
            style={{
              background:
                done >= TOTAL
                  ? "rgba(21,128,61,.12)"
                  : running
                    ? "rgba(224,49,31,.12)"
                    : "rgba(180,83,9,.14)",
              color:
                done >= TOTAL
                  ? "#15803D"
                  : running
                    ? "#E0311F"
                    : "#B45309",
            }}
          >
            {done >= TOTAL ? "DONE" : running ? "RUNNING" : "PAUSED"}
          </span>
        </div>

        {rows.map((j) => (
          <div
            key={j.name}
            className="pbq-row"
            style={{ opacity: !j.finished && !running ? 0.62 : 1 }}
          >
            <i
              className="pbq-dot"
              style={{
                background: j.finished ? "#15803D" : running ? "#E0311F" : "#B45309",
              }}
            />
            <strong>{j.name}</strong>
            <small>{j.finished ? "DONE" : j.size}</small>
          </div>
        ))}

        <div className="pbq-bar" aria-hidden>
          <i
            style={{
              width: `${Math.max(4, pct)}%`,
              background: done >= TOTAL ? "#15803D" : running ? "#E0311F" : "#B45309",
            }}
          />
        </div>
      </section>

      <button
        type="button"
        className="pbq-btn"
        aria-pressed={running}
        onClick={toggle}
      >
        {done >= TOTAL
          ? lang === "zh"
            ? "重新运行队列"
            : "Restart queue"
          : running
            ? lang === "zh"
              ? "暂停队列"
              : "Pause queue"
            : lang === "zh"
              ? "开始批量导出"
              : "Start batch"}
      </button>
    </div>
  );
}
