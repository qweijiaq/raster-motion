"use client";
import React, { useEffect, useRef, useState } from "react";

const ARTICLES = [
  { id: "a1", zh: "网格为什么比灵感更耐看", en: "Why grids outlast trends", meta: "4 min" },
  { id: "a2", zh: "质数错相与呼吸的自然感", en: "Prime-modulo breathing", meta: "3 min" },
  { id: "a3", zh: "非阻塞的后台状态胶囊", en: "Non-blocking status capsules", meta: "5 min" },
  { id: "a4", zh: "字体与留白的光学对齐", en: "Optical alignment in type", meta: "6 min" },
  { id: "a5", zh: "零外链的纯矢量对比镜", en: "Vector optical compare", meta: "4 min" },
  { id: "a6", zh: "可随时打断的相机缓出", en: "Interruptible camera easing", meta: "5 min" },
];

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function FocusCapsuleMorphDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  targetItems = 4,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  targetItems?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [status, setStatus] = useState<"active" | "done">("active");
  const [dockOpen, setDockOpen] = useState(true);
  const [elapsed, setElapsed] = useState(14);
  const [visited, setVisited] = useState<string[]>(["a1", "a2"]);
  const [activeVis, setActiveVis] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const shown = ARTICLES.slice(0, Math.max(2, Math.min(6, targetItems)));
  const doneCount = visited.filter((id) => shown.some((a) => a.id === id)).length;
  const ratio = Math.min(1, doneCount / shown.length);
  const eta =
    doneCount > 0 && doneCount < shown.length
      ? Math.round((elapsed / doneCount) * (shown.length - doneCount))
      : 0;

  useEffect(() => {
    const el = rootRef.current;
    let inView = true;
    const sync = () => setActiveVis(inView && !document.hidden);
    let obs: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          sync();
        },
        { threshold: 0.01 },
      );
      obs.observe(el);
    }
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      obs?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (status !== "active" || !activeVis) return;
    const t = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [status, activeVis]);

  function openArticle(id: string) {
    if (status !== "active") {
      setStatus("active");
      setVisited([id]);
      setElapsed(0);
      return;
    }
    setVisited((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      const nextDone = next.filter((x) => shown.some((a) => a.id === x)).length;
      if (nextDone >= shown.length) setStatus("done");
      return next;
    });
  }

  function resetRound() {
    setStatus("active");
    setVisited([]);
    setElapsed(0);
    setDockOpen(true);
  }

  return (
    <div
      ref={rootRef}
      className="rm-fcm"
      data-craft="focus-capsule-morph"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-fcm{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;padding:4cqw;gap:2.4cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']){background:#111214;color:#F4F4F5}
        .fcm-head{display:flex;align-items:center;justify-content:space-between;font-size:1.85cqw;font-weight:700}
        .fcm-head span{font:600 1.6cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.62;font-variant-numeric:tabular-nums}
        .fcm-list{display:grid;gap:1.5cqw;max-width:58cqw;flex:1;align-content:start}
        .fcm-item{appearance:none;border:1px solid rgba(24,24,27,.12);background:#fff;color:inherit;border-radius:1.4cqw;padding:1.8cqw 2.2cqw;display:flex;align-items:center;justify-content:space-between;gap:1.5cqw;cursor:pointer;text-align:left;transition:border-color var(--settle) ease,background-color var(--settle) ease,transform 120ms ease}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-item{background:#18191D;border-color:rgba(255,255,255,.12)}
        .fcm-item:hover{transform:translateX(.5cqw)}
        .fcm-item.is-read{border-color:#15803D;background:rgba(21,128,61,.06)}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-item.is-read{border-color:#22C55E;background:rgba(34,197,94,.12)}
        .fcm-item-t{font-size:1.95cqw;font-weight:620;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .fcm-item-m{font:600 1.55cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.6;white-space:nowrap;font-variant-numeric:tabular-nums}
        .fcm-item.is-read .fcm-item-m{color:#15803D;opacity:1}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-item.is-read .fcm-item-m{color:#4ADE80}
        .fcm-dock{position:absolute;right:4cqw;bottom:4cqw;width:36cqw;padding:2.6cqw;border-radius:2.2cqw;background:#FFFFFF;color:#18181B;border:1px solid rgba(24,24,27,.16);box-shadow:0 16px 36px -14px rgba(0,0,0,.22);display:grid;gap:1.6cqw;transition:width var(--settle) cubic-bezier(.2,.82,.24,1),padding var(--settle) ease,border-radius var(--settle) ease,border-color var(--settle) ease}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-dock{background:#1B1D22;color:#F4F4F5;border-color:rgba(255,255,255,.18)}
        .fcm-dock.is-done{border-color:#15803D}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-dock.is-done{border-color:#22C55E}
        .fcm-dock.is-mini{width:auto;padding:1.4cqw 2.4cqw;border-radius:99px;display:flex;align-items:center;gap:1.4cqw;cursor:pointer}
        .fcm-d-row{display:flex;align-items:center;justify-content:space-between;gap:1cqw}
        .fcm-d-label{display:inline-flex;align-items:center;gap:1cqw;font-size:1.75cqw;font-weight:700}
        .fcm-live{width:1.3cqw;height:1.3cqw;border-radius:50%;background:#E0311F;animation:fcm-pulse 1.8s ease-in-out infinite}
        .fcm-dock.is-done .fcm-live{background:#15803D;animation:none}
        .rm-fcm[data-still='true'] .fcm-live{animation:none}
        @keyframes fcm-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.82)}}
        .fcm-icon-btn{appearance:none;border:0;background:transparent;color:inherit;opacity:.62;cursor:pointer;font-size:1.8cqw;padding:.3cqw .8cqw;border-radius:6px}
        .fcm-icon-btn:hover{opacity:1;background:rgba(128,128,128,.14)}
        .fcm-clock{font:700 4.6cqw/1 ui-monospace,SFMono-Regular,monospace;letter-spacing:.02em;font-variant-numeric:tabular-nums}
        .fcm-track{height:1cqw;border-radius:99px;background:rgba(24,24,27,.1);overflow:hidden}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-track{background:rgba(255,255,255,.12)}
        .fcm-track i{display:block;height:100%;background:#E0311F;transition:width var(--settle) cubic-bezier(.2,.82,.24,1),background-color var(--settle) ease}
        .fcm-dock.is-done .fcm-track i{background:#15803D}
        .fcm-meta{font:600 1.55cqw/1.35 ui-monospace,SFMono-Regular,monospace;opacity:.72;font-variant-numeric:tabular-nums}
        .fcm-btns{display:flex;gap:1cqw}
        .fcm-primary{appearance:none;border:0;background:#18181B;color:#fff;font-size:1.65cqw;font-weight:650;padding:.85cqw 2cqw;border-radius:99px;cursor:pointer;white-space:nowrap}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-primary{background:#F4F4F5;color:#111214}
        .fcm-dock.is-done .fcm-primary{background:#15803D;color:#fff}
        .fcm-ghost{appearance:none;border:1px solid rgba(24,24,27,.16);background:transparent;color:inherit;font-size:1.65cqw;font-weight:600;padding:.85cqw 1.8cqw;border-radius:99px;cursor:pointer}
        :is([data-theme='dark'] .rm-fcm,.rm-fcm[data-dark='true']) .fcm-ghost{border-color:rgba(255,255,255,.2)}
      `}</style>

      <div className="fcm-head">
        <div>{lang === "zh" ? "点选左侧条目计入本次专注" : "Tap articles to track in focus"}</div>
        <span>
          {doneCount} / {shown.length}
        </span>
      </div>

      <div className="fcm-list" role="group" aria-label={lang === "zh" ? "阅读列表" : "Reading queue"}>
        {shown.map((a) => {
          const read = visited.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              className={"fcm-item" + (read ? " is-read" : "")}
              aria-pressed={read}
              onClick={() => openArticle(a.id)}
            >
              <span className="fcm-item-t">{lang === "zh" ? a.zh : a.en}</span>
              <span className="fcm-item-m">
                {read ? (lang === "zh" ? "✓ 已读" : "✓ Read") : a.meta}
              </span>
            </button>
          );
        })}
      </div>

      {!dockOpen ? (
        <button
          type="button"
          className={"fcm-dock is-mini" + (status === "done" ? " is-done" : "")}
          aria-label={lang === "zh" ? "展开专注胶囊" : "Expand focus capsule"}
          onClick={() => setDockOpen(true)}
        >
          <span className="fcm-live" />
          <span style={{ fontWeight: 700, fontSize: "1.8cqw", fontVariantNumeric: "tabular-nums" }}>
            {status === "done"
              ? lang === "zh"
                ? "已完成"
                : "Done"
              : fmtClock(elapsed)}
          </span>
          <span style={{ opacity: 0.65, fontSize: "1.6cqw", fontVariantNumeric: "tabular-nums" }}>
            {doneCount}/{shown.length}
          </span>
        </button>
      ) : (
        <aside className={"fcm-dock" + (status === "done" ? " is-done" : "")}>
          <div className="fcm-d-row">
            <span className="fcm-d-label">
              <span className="fcm-live" />
              {status === "done"
                ? lang === "zh"
                  ? "本轮完成"
                  : "Complete"
                : lang === "zh"
                  ? "专注进行中"
                  : "Focusing"}
            </span>
            <button
              type="button"
              className="fcm-icon-btn"
              aria-label={lang === "zh" ? "收起" : "Collapse"}
              onClick={() => setDockOpen(false)}
            >
              ▾
            </button>
          </div>
          <div className="fcm-clock">{fmtClock(elapsed)}</div>
          <div className="fcm-track">
            <i style={{ width: `${Math.round(ratio * 100)}%` }} />
          </div>
          <div className="fcm-meta">
            {doneCount} / {shown.length} {lang === "zh" ? "条" : "items"}
            {status === "active" && eta > 0
              ? ` · ${lang === "zh" ? "预计还需" : "ETA"} ${fmtClock(eta)}`
              : ""}
          </div>
          <div className="fcm-btns">
            {status === "done" ? (
              <button type="button" className="fcm-primary" onClick={resetRound}>
                {lang === "zh" ? "重开一轮" : "Restart"}
              </button>
            ) : (
              <button type="button" className="fcm-primary" onClick={() => setStatus("done")}>
                {lang === "zh" ? "结束结算" : "Finish"}
              </button>
            )}
            <button type="button" className="fcm-ghost" onClick={() => setDockOpen(false)}>
              {lang === "zh" ? "收起" : "Mini"}
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
