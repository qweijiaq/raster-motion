"use client";
import React, { useState } from "react";

const TAGS = ["留白克制", "节奏太碎", "对比柔和"];

export function TasteVerdictStampDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  tilt = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [verdict, setVerdict] = useState<"like" | "drop">("like");
  const [tag, setTag] = useState(0);
  const [stampKey, setStampKey] = useState(0);
  const [log, setLog] = useState<string[]>(["+ 留白克制"]);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  function decide(next: "like" | "drop") {
    setVerdict(next);
    setStampKey((k) => k + 1);
    const entry = `${next === "like" ? "+" : "−"} ${TAGS[tag]}`;
    setLog((prev) => [entry, ...prev.filter((x) => x !== entry)].slice(0, 2));
  }

  return (
    <div
      className="rm-tvs"
      data-craft="taste-verdict-stamp"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes tvs-impact{0%{transform:scale(1.58) rotate(var(--rot));opacity:.2}62%{transform:scale(.94) rotate(var(--rot));opacity:1}100%{transform:scale(1) rotate(var(--rot));opacity:1}}
        .rm-tvs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4.6cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']){background:#111113;color:#F4F4F5}
        .tvs-card{position:relative;width:62cqw;padding:3cqw;border-radius:1.8cqw;background:#fff;color:#18181B;box-shadow:0 16px 32px -18px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;grid-template-columns:15cqw 1fr;gap:2.8cqw;align-items:center}
        :is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']) .tvs-card{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -20px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .tvs-poster{width:15cqw;aspect-ratio:3/4;border-radius:.8cqw;background:#FAF8F4;border:1px solid rgba(24,24,27,.1);padding:1.4cqw;display:grid;grid-template-rows:1fr auto;gap:.8cqw;overflow:hidden}
        .tvs-poster-geo{display:grid;grid-template-columns:1fr 1fr;gap:.8cqw}
        .tvs-poster-geo i{background:#18181B;border-radius:2px}
        .tvs-poster-geo b{background:#E0311F;border-radius:50%}
        .tvs-poster small{font:700 1.25cqw ui-monospace,monospace;color:#18181B;letter-spacing:.05em}
        .tvs-info{display:grid;gap:1cqw}
        .tvs-info small{font:600 1.45cqw ui-monospace,monospace;color:#71717A;letter-spacing:.06em}
        .tvs-info strong{font-size:2.9cqw;letter-spacing:-.03em}
        .tvs-info span{font-size:1.7cqw;color:#71717A}
        .tvs-stamp{position:absolute;right:2.6cqw;top:2.2cqw;padding:.55cqw 1.6cqw;border:2px solid #E0311F;color:#E0311F;border-radius:.7cqw;font:800 1.75cqw ui-monospace,monospace;letter-spacing:.08em;background:rgba(255,255,255,.6);animation:tvs-impact var(--ms) cubic-bezier(.22,1,.36,1) both}
        :is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']) .tvs-stamp{background:rgba(26,26,30,.72)}
        .tvs-tags,.tvs-acts{display:flex;gap:1.5cqw;flex-wrap:wrap;justify-content:center}
        .tvs-tags button,.tvs-acts button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.85cqw 2.4cqw;border-radius:99px;font-size:1.8cqw;font-weight:600;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']) .tvs-tags button,:is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']) .tvs-acts button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .tvs-tags button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']) .tvs-tags button[aria-pressed='true']{background:#F4F4F5;color:#111113}
        .tvs-acts button[data-v='like'][aria-pressed='true']{background:#15803D;color:#fff;border-color:#15803D}
        .tvs-acts button[data-v='drop'][aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
        .tvs-log{font:600 1.65cqw ui-monospace,monospace;opacity:.72;display:flex;gap:2cqw}
      `}</style>

      <div className="tvs-card">
        <div className="tvs-poster" aria-hidden>
          <div className="tvs-poster-geo">
            <i />
            <b />
          </div>
          <small>CH-04</small>
        </div>
        <div className="tvs-info">
          <small>TASTETRAINER · SPECIMEN</small>
          <strong>{lang === "zh" ? "瑞士网格海报 04" : "Swiss Poster 04"}</strong>
          <span>{TAGS[tag]}</span>
        </div>
        <span
          key={stampKey}
          className="tvs-stamp"
          style={
            {
              "--rot": `${verdict === "like" ? -tilt : tilt}deg`,
              borderColor: verdict === "like" ? "#15803D" : "#E0311F",
              color: verdict === "like" ? "#15803D" : "#E0311F",
            } as React.CSSProperties
          }
        >
          {verdict === "like" ? "KEEP" : "DROP"}
        </span>
      </div>

      <div className="tvs-tags">
        {TAGS.map((t, i) => (
          <button key={t} type="button" aria-pressed={i === tag} onClick={() => setTag(i)}>
            {t}
          </button>
        ))}
      </div>

      <div className="tvs-acts">
        <button
          type="button"
          data-v="like"
          aria-pressed={verdict === "like"}
          onClick={() => decide("like")}
        >
          {lang === "zh" ? "保留 ✓" : "Keep ✓"}
        </button>
        <button
          type="button"
          data-v="drop"
          aria-pressed={verdict === "drop"}
          onClick={() => decide("drop")}
        >
          {lang === "zh" ? "否掉 ×" : "Drop ×"}
        </button>
      </div>

      <div className="tvs-log">
        <span>taste.md →</span>
        <span>{log.join(" · ")}</span>
      </div>
    </div>
  );
}
