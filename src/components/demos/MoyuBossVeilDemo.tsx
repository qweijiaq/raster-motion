"use client";
import React, { useState } from "react";

export function MoyuBossVeilDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 280,
  blur = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [hidden, setHidden] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));

  return (
    <div
      className="rm-mbv"
      data-craft="moyu-boss-veil"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "b" || e.key === "B") setHidden((v) => !v);
      }}
    >
      <style>{`
        .rm-mbv{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']){background:#111113;color:#F4F4F5}
        .mbv-win{position:relative;width:70cqw;border-radius:1.8cqw;background:#fff;color:#18181B;overflow:hidden;box-shadow:0 16px 34px -20px rgba(0,0,0,.25),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-win{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -20px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .mbv-chrome{display:flex;align-items:center;justify-content:space-between;padding:1.6cqw 2.6cqw;border-bottom:1px solid rgba(24,24,27,.08);font:600 1.45cqw ui-monospace,monospace;color:#71717A}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-chrome{border-color:rgba(255,255,255,.09)}
        .mbv-dots{display:flex;gap:.9cqw}
        .mbv-dots i{width:1.2cqw;height:1.2cqw;border-radius:50%;background:rgba(24,24,27,.16)}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-dots i{background:rgba(255,255,255,.18)}
        .mbv-body{position:relative;padding:3cqw 3.4cqw}
        .mbv-lines{display:grid;gap:1.5cqw;font-size:2.15cqw;line-height:1.5;transition:filter var(--ms) ease,opacity var(--ms) ease}
        .mbv-lines span{padding:.5cqw 1.4cqw;border-radius:.7cqw;border-left:2px solid transparent}
        .mbv-lines .is-now{color:#E0311F;font-weight:650;border-left-color:#E0311F;background:rgba(224,49,31,.06)}
        .mbv-anchor{position:absolute;left:0;top:50%;transform:translateY(-50%);width:4px;height:4.6cqw;border-radius:0 4px 4px 0;background:#E0311F;z-index:3;transition:opacity var(--ms) ease,height var(--ms) cubic-bezier(.22,1,.36,1)}
        .mbv-veil{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:1.2cqw;padding:2.6cqw 4cqw;background:rgba(244,244,245,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font:500 1.65cqw ui-monospace,monospace;color:#3F3F46;transition:opacity var(--ms) ease;pointer-events:none}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-veil{background:rgba(20,20,23,.86);color:#D4D4D8}
        .mbv-veil b{color:#15803D;font-weight:700}
        .mbv-actions{display:flex;align-items:center;gap:2cqw}
        .mbv-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3.2cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;display:inline-flex;align-items:center;gap:1.2cqw;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-btn{background:#F4F4F5;color:#111113}
        .mbv-btn[aria-pressed='true']{background:#E0311F;color:#fff}
        .mbv-btn kbd{font:700 1.45cqw ui-monospace,monospace;padding:.2cqw .85cqw;border-radius:.5cqw;background:rgba(255,255,255,.18);color:inherit}
        :is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']) .mbv-btn:not([aria-pressed='true']) kbd{background:rgba(0,0,0,.12)}
      `}</style>

      <div className="mbv-win">
        <div className="mbv-chrome">
          <div className="mbv-dots" aria-hidden><i /><i /><i /></div>
          <span>{hidden ? "sync-daemon.log" : "chapter-04.md · L14"}</span>
        </div>
        <div className="mbv-body">
          <i
            className="mbv-anchor"
            style={{
              opacity: hidden ? 1 : 0.35,
              height: hidden ? "5.2cqw" : "3.2cqw",
            }}
            aria-hidden
          />
          <div
            className="mbv-lines"
            style={{
              filter: hidden ? `blur(${blur}px)` : "none",
              opacity: hidden ? 0.2 : 1,
            }}
          >
            <span>清晨的第一班车还没进站，月台仍泛着湿冷的蓝光</span>
            <span className="is-now">报纸已经摊开在长椅上（已锁定阅读锚点）</span>
            <span>窗外的日光恰好落在目录页的折角处</span>
          </div>
          <div className="mbv-veil" style={{ opacity: hidden ? 1 : 0 }}>
            <div><b>[OK]</b> workspace index synced (142ms)</div>
            <div><b>[INFO]</b> anchor preserved at line 14</div>
            <div><b>[IDLE]</b> press B to resume reading</div>
          </div>
        </div>
      </div>

      <div className="mbv-actions">
        <button
          type="button"
          className="mbv-btn"
          aria-pressed={hidden}
          onClick={() => setHidden((v) => !v)}
        >
          <span>{hidden ? (lang === "zh" ? "恢复原阅读行" : "Resume line") : lang === "zh" ? "老板键隐身" : "Boss veil"}</span>
          <kbd>B</kbd>
        </button>
      </div>
    </div>
  );
}
