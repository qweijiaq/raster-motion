"use client";
import React, { useEffect, useRef, useState } from "react";

export function EvidenceCascadeWithdrawDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
  stagger = 90,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [withdrawn, setWithdrawn] = useState(false);
  const [cascade, setCascade] = useState(true);
  const [step, setStep] = useState(0); // 0 none, 1 E1, 2 E2+A, 3 E3 (B immune)
  const timersRef = useRef<number[]>([]);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const gap = reducedMotion ? 0 : Math.max(30, Math.round(stagger / speedScale));

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }

  useEffect(() => clearTimers, []);

  function runToggle() {
    clearTimers();
    if (withdrawn) {
      setWithdrawn(false);
      setStep(0);
      return;
    }
    setWithdrawn(true);
    setStep(1);
    if (!cascade) return;
    if (gap === 0) {
      setStep(3);
      return;
    }
    timersRef.current.push(
      window.setTimeout(() => setStep(2), gap),
      window.setTimeout(() => setStep(3), gap * 2),
    );
  }

  function flipCascade() {
    const next = !cascade;
    setCascade(next);
    clearTimers();
    if (withdrawn) {
      setStep(next ? 3 : 1);
    }
  }

  const e1Bad = withdrawn && step >= 1;
  const e2Bad = withdrawn && cascade && step >= 2;
  const e3Bad = withdrawn && cascade && step >= 3;
  const claimABad = e2Bad;
  const affectedCount = (e1Bad ? 1 : 0) + (e2Bad ? 1 : 0) + (e3Bad ? 1 : 0) + (claimABad ? 1 : 0);

  return (
    <div
      className="rm-ecw"
      data-craft="evidence-cascade-withdraw"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ecw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']){background:#111214;color:#F4F4F5}
        .ecw-top{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .ecw-btns{display:flex;gap:1cqw;align-items:center}
        .ecw-primary{appearance:none;border:0;background:#E0311F;color:#fff;font-size:1.7cqw;font-weight:650;padding:.75cqw 2cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease}
        .ecw-primary.is-restore{background:#18181B}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-primary.is-restore{background:#F4F4F5;color:#111214}
        .ecw-toggle{appearance:none;border:1px solid rgba(24,24,27,.18);background:transparent;color:inherit;font-size:1.6cqw;font-weight:600;padding:.65cqw 1.6cqw;border-radius:99px;cursor:pointer;white-space:nowrap}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-toggle{border-color:rgba(255,255,255,.2)}
        .ecw-toggle[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-toggle[aria-pressed='true']{background:#F4F4F5;color:#111214;border-color:#F4F4F5}
        .ecw-count{font:700 1.7cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
        .ecw-stage{position:relative;flex:1;min-height:0;border-radius:1.8cqw;background:#FFFFFF;border:1px solid rgba(24,24,27,.12);padding:3cqw;display:grid;grid-template-columns:1fr 1fr 1.08fr;gap:4.5cqw;align-items:center}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-stage{background:#18191D;border-color:rgba(255,255,255,.14)}
        .ecw-wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
        .ecw-col{position:relative;z-index:2;display:grid;gap:5.4cqw}
        .ecw-node{border-radius:1.4cqw;border:1px solid rgba(24,24,27,.14);background:#FAFAF7;color:#18181B;padding:1.8cqw 2cqw;display:grid;gap:.65cqw;transition:border-color var(--settle) ease,background-color var(--settle) ease,color var(--settle) ease,transform var(--settle) ease}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-node{background:#111214;color:#F4F4F5;border-color:rgba(255,255,255,.16)}
        .ecw-node strong{font-size:1.85cqw;font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:.8cqw}
        .ecw-node small{font:600 1.4cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.68}
        .ecw-node.is-bad{border-color:#E0311F;background:rgba(224,49,31,.08);color:#B91C1C;transform:translateX(.4cqw)}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-node.is-bad{background:rgba(224,49,31,.16);color:#FCA5A5}
        .ecw-node.is-bad .ecw-st{background:#E0311F;color:#fff}
        .ecw-node.is-safe{border-color:#15803D;background:rgba(21,128,61,.07)}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-node.is-safe{border-color:#22C55E;background:rgba(34,197,94,.12)}
        .ecw-st{font:700 1.25cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.35cqw .8cqw;border-radius:99px;background:rgba(21,128,61,.14);color:#15803D;white-space:nowrap}
        :is([data-theme='dark'] .rm-ecw,.rm-ecw[data-dark='true']) .ecw-st{color:#4ADE80}
        .ecw-strike{text-decoration:line-through;opacity:.55}
        .ecw-foot{font:500 1.55cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.68;display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}
      `}</style>

      <div className="ecw-top">
        <div className="ecw-btns">
          <button
            type="button"
            className={"ecw-primary" + (withdrawn ? " is-restore" : "")}
            aria-pressed={withdrawn}
            onClick={runToggle}
          >
            {withdrawn
              ? lang === "zh"
                ? "恢复源证据 E1"
                : "Restore E1"
              : lang === "zh"
                ? "撤回源证据 E1"
                : "Withdraw E1"}
          </button>
          <button
            type="button"
            className="ecw-toggle"
            aria-pressed={cascade}
            onClick={flipCascade}
          >
            {lang === "zh"
              ? `家族级联 ${cascade ? "ON" : "OFF"}`
              : `Cascade ${cascade ? "ON" : "OFF"}`}
          </button>
        </div>
        <span className="ecw-count" style={{ color: affectedCount > 0 ? "#E0311F" : undefined }}>
          {lang === "zh" ? `受影响 ${affectedCount} 项` : `${affectedCount} affected`}
        </span>
      </div>

      <div className="ecw-stage">
        <svg className="ecw-wires" viewBox="0 0 320 180" preserveAspectRatio="none" aria-hidden="true">
          {/* E1 -> E2 */}
          <path d="M98,66 L118,66" fill="none" stroke={e2Bad ? "#E0311F" : "currentColor"} strokeOpacity={e2Bad ? 0.9 : 0.28} strokeWidth={e2Bad ? 2 : 1.3} />
          {/* E2 -> E3 */}
          <path d="M158,82 L158,98" fill="none" stroke={e3Bad ? "#E0311F" : "currentColor"} strokeOpacity={e3Bad ? 0.9 : 0.28} strokeWidth={e3Bad ? 2 : 1.3} />
          {/* E2 -> Claim A */}
          <path d="M198,66 L216,66" fill="none" stroke={claimABad ? "#E0311F" : "currentColor"} strokeOpacity={claimABad ? 0.9 : 0.28} strokeWidth={claimABad ? 2 : 1.3} />
          {/* E3 -> Claim B */}
          <path d="M198,114 L216,114" fill="none" stroke={e3Bad ? "#E0311F" : "currentColor"} strokeOpacity={e3Bad ? 0.72 : 0.28} strokeWidth={e3Bad ? 1.6 : 1.3} strokeDasharray={e3Bad ? "4 3" : undefined} />
          {/* E4 -> Claim B */}
          <path d="M52,130 C92,162 224,162 268,130" fill="none" stroke="#15803D" strokeOpacity="0.65" strokeWidth="1.6" />
        </svg>

        <div className="ecw-col">
          <div className={"ecw-node" + (e1Bad ? " is-bad" : "")}>
            <strong>
              E1 <span className="ecw-st">{e1Bad ? (lang === "zh" ? "已撤回" : "OUT") : (lang === "zh" ? "有效" : "OK")}</span>
            </strong>
            <small>{lang === "zh" ? "原始预印本" : "Primary source"}</small>
          </div>
          <div className="ecw-node is-safe">
            <strong>
              E4 <span className="ecw-st">{lang === "zh" ? "独立" : "IND"}</span>
            </strong>
            <small>{lang === "zh" ? "独立复现基准" : "Independent lab"}</small>
          </div>
        </div>

        <div className="ecw-col">
          <div className={"ecw-node" + (e2Bad ? " is-bad" : "")}>
            <strong>
              E2 <span className="ecw-st">{e2Bad ? (lang === "zh" ? "级联" : "OUT") : (lang === "zh" ? "有效" : "OK")}</span>
            </strong>
            <small>{lang === "zh" ? "衍生译文 ← E1" : "Translation ← E1"}</small>
          </div>
          <div className={"ecw-node" + (e3Bad ? " is-bad" : "")}>
            <strong>
              E3 <span className="ecw-st">{e3Bad ? (lang === "zh" ? "级联" : "OUT") : (lang === "zh" ? "有效" : "OK")}</span>
            </strong>
            <small>{lang === "zh" ? "二次引述 ← E2" : "Quote ← E2"}</small>
          </div>
        </div>

        <div className="ecw-col">
          <div className={"ecw-node" + (claimABad ? " is-bad" : "")}>
            <strong>
              {lang === "zh" ? "论点 A" : "Claim A"}
              <span className="ecw-st">{claimABad ? (lang === "zh" ? "待复核" : "WARN") : (lang === "zh" ? "稳固" : "OK")}</span>
            </strong>
            <small>{lang === "zh" ? "仅引 E2" : "Cites E2 only"}</small>
          </div>
          <div className="ecw-node is-safe">
            <strong>
              {lang === "zh" ? "论点 B" : "Claim B"}
              <span className="ecw-st">{lang === "zh" ? "免疫" : "SAFE"}</span>
            </strong>
            <small>
              <span className={e3Bad ? "ecw-strike" : ""}>E3</span> + E4
            </small>
          </div>
        </div>
      </div>

      <div className="ecw-foot">
        <span>
          {lang === "zh"
            ? "独立来源家族 E4 不受同源撤回牵连"
            : "Independent source E4 shields Claim B"}
        </span>
        <span>stagger {stagger}ms</span>
      </div>
    </div>
  );
}
