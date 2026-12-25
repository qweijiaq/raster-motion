"use client";
import React, { useState } from "react";

const SAMPLE = ["4", "8", "2", "9", "1", "6"];

export function OtpMagneticSlotsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  stagger = 45,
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
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(90, Math.round(duration / speedScale));
  const [code, setCode] = useState("");
  const [caret, select] = useState(0);
  const [sample, demo] = useState(false);
  const composing = React.useRef(false);
  function write(raw: string, pos = raw.length) {
    const clean = (s: string) =>
      s
        .normalize("NFKC")
        .replace(/[^0-9]/g, "")
        .slice(0, 6);
    demo(false);
    setCode(clean(raw));
    select(clean(raw.slice(0, pos)).length);
  }
  function read(input: HTMLInputElement) {
    if (composing.current) return;
    write(input.value, input.selectionStart ?? input.value.length);
  }

  void sceneId;

  return (
    <div
      className="rm-oms"
      data-craft="otp-magnetic-slots"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--oms-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-oms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-oms{background:#111112;color:#F4F4F5}
        .rm-oms *{box-sizing:border-box}
        .oms-row{display:flex;align-items:center;gap:1.4cqw}
        .oms-gap{width:2.2cqw;height:.4cqw;border-radius:99px;background:rgba(128,128,128,.35)}
        .oms-slot{width:9.2cqw;height:12cqw;border-radius:1.8cqw;background:#FFFFFF;border:0;box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.07);display:grid;place-items:center;font-size:4.8cqw;font-weight:630;transition:border-color 200ms ease,transform var(--oms-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .oms-slot{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .oms-slot.is-on{border-color:#16A34A;transform:translateY(-.5cqw)}
        .oms-slot span{opacity:0;transform:translateY(2cqw) scale(.85);transition:opacity 180ms ease,transform var(--oms-ms) cubic-bezier(.34,1.45,.64,1)}
        .oms-slot.is-on span{opacity:1;transform:none}
        .oms-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .oms-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-oms *{transition:none!important}}
      .oms-row{position:relative}.oms-entry{appearance:none;position:absolute;inset:0;width:100%;height:100%;color:transparent!important;caret-color:transparent;background:transparent!important;border:0;font-size:16px;cursor:text;z-index:1}.oms-slot{position:relative}.oms-row:focus-within .oms-slot[data-caret=true]:after{content:"";position:absolute;bottom:1cqw;width:38%;height:.64cqw;border-radius:1cqw;background:var(--signal)}.oms-row:focus-within .oms-slot[data-caret=true]{background:var(--tone)}.oms-row:has(input:disabled){opacity:.65}
.oms-entry::selection{background:transparent}.oms-slot:not(.is-on):before{content:"";height:.55cqw;width:2cqw;background:var(--sub);opacity:.45;position:absolute;border-radius:.4cqw}
`}</style>
      <div className="oms-row">
        <input
          className="oms-entry"
          aria-label={cn ? "六位示例数字" : "Six sample digits"}
          type="text"
          autoComplete="off"
          inputMode="numeric"
          spellCheck={false}
          value={code}
          onChange={(e) => {
            if (composing.current) setCode(e.target.value);
            else read(e.target);
          }}
          onSelect={(e) =>
            select(e.currentTarget.selectionStart ?? code.length)
          }
          onCompositionStart={() => {
            composing.current = true;
          }}
          onCompositionEnd={(e) => {
            composing.current = false;
            read(e.currentTarget);
          }}
          onPointerUp={(e) => {
            const el = e.currentTarget,
              r = el.getBoundingClientRect();
            const at = Math.max(
              0,
              Math.min(
                code.length,
                Math.round(((e.clientX - r.left) / r.width) * 6),
              ),
            );
            el.setSelectionRange(at, at);
            select(at);
          }}
        />
        {SAMPLE.map((_, i) => (
          <React.Fragment key={i}>
            {i === 3 && <span className="oms-gap" aria-hidden />}
            <div
              data-caret={Math.min(5, caret) === i}
              aria-hidden
              className={`oms-slot ${code[i] ? "is-on" : ""}`}
            >
              <span
                style={{ transitionDelay: sample ? i * stagger + "ms" : "0ms" }}
              >
                {code[i]}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
      <button
        type="button"
        className="oms-btn"
        onClick={() => {
          if (code) write("");
          else {
            write(SAMPLE.join(""));
            demo(true);
          }
        }}
      >
        {code ? (cn ? "清空" : "Clear") : cn ? "填入示例" : "Use example"}
      </button>
    </div>
  );
}
