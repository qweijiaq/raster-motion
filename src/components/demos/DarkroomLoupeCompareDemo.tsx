"use client";
import React, { useId, useRef, useState } from "react";

function SwissPlateArt({
  variant,
  scratched,
  clipPrefix,
}: {
  variant: "orig" | "fixed";
  scratched: boolean;
  clipPrefix: string;
}) {
  const isOrig = variant === "orig";
  return (
    <svg
      viewBox="0 0 320 190"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${clipPrefix}-sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isOrig ? "#D9CFB8" : "#ECEEEB"} />
          <stop offset="100%" stopColor={isOrig ? "#C7B89A" : "#D5D9D7"} />
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill={`url(#${clipPrefix}-sky-${variant})`} />
      {/* 极细建筑网格 */}
      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * 40 + 20}
          y1="0"
          x2={i * 40 + 20}
          y2="190"
          stroke={isOrig ? "#8F826A" : "#18181B"}
          strokeOpacity={isOrig ? 0.14 : 0.08}
          strokeWidth="0.6"
        />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <line
          key={`h${i}`}
          x1="0"
          y1={i * 38 + 19}
          x2="320"
          y2={i * 38 + 19}
          stroke={isOrig ? "#8F826A" : "#18181B"}
          strokeOpacity={isOrig ? 0.14 : 0.08}
          strokeWidth="0.6"
        />
      ))}
      {/* 主体建筑体块 */}
      <rect x="44" y="34" width="108" height="156" fill={isOrig ? "#8E8169" : "#222428"} />
      <rect x="152" y="64" width="124" height="126" fill={isOrig ? "#A89B82" : "#3A3E44"} />
      {/* 窗列 */}
      {[0, 1, 2].map((col) =>
        [0, 1, 2, 3].map((row) => (
          <rect
            key={`w-${col}-${row}`}
            x={60 + col * 28}
            y={52 + row * 28}
            width="16"
            height="18"
            fill={isOrig ? "#D5C9B2" : "#F5F5F2"}
            opacity={isOrig ? 0.72 : 0.92}
          />
        )),
      )}
      {/* 拱门 */}
      <path
        d="M180 190 L180 124 A34 34 0 0 1 248 124 L248 190 Z"
        fill={isOrig ? "#D2C5AC" : "#EFEFEA"}
      />
      <path
        d="M196 190 L196 128 A18 18 0 0 1 232 128 L232 190 Z"
        fill={isOrig ? "#6E624D" : "#18181B"}
      />
      {/* 朱红校准构图线 */}
      <circle
        cx="214"
        cy="90"
        r="12"
        fill={isOrig ? "#B07C62" : "#E0311F"}
        opacity={isOrig ? 0.55 : 0.95}
      />
      <line
        x1="44"
        y1="156"
        x2="276"
        y2="156"
        stroke={isOrig ? "#9D725B" : "#E0311F"}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        opacity={isOrig ? 0.65 : 0.9}
      />
      {/* 胶片参数角标 */}
      <text
        x="14"
        y="22"
        fill={isOrig ? "#6A5D49" : "#18181B"}
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontWeight="600"
        letterSpacing="0.8"
      >
        F/8 · 1/125 · ISO 100
      </text>
      <text
        x="236"
        y="22"
        fill={isOrig ? "#8F6A56" : "#E0311F"}
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontWeight="700"
        letterSpacing="0.8"
      >
        {isOrig ? "ORIGINAL" : "RESTORED"}
      </text>
      {/* 底片划痕与尘点 */}
      {scratched && (
        <g stroke={isOrig ? "#F8F3E8" : "#FFFFFF"} strokeOpacity={isOrig ? 0.68 : 0.42}>
          <line x1="94" y1="0" x2="88" y2="190" strokeWidth="0.9" />
          <line x1="208" y1="0" x2="213" y2="190" strokeWidth="0.6" strokeDasharray="16 8 4 10" />
          <circle cx="132" cy="74" r="1.4" fill="#F8F3E8" stroke="none" />
          <circle cx="242" cy="52" r="1.8" fill="#F8F3E8" stroke="none" />
          <circle cx="66" cy="142" r="1.1" fill="#F8F3E8" stroke="none" />
        </g>
      )}
    </svg>
  );
}

export function DarkroomLoupeCompareDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 300,
  zoom = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  zoom?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [mode, setMode] = useState<"loupe" | "slider">("loupe");
  const [split, setSplit] = useState(0.46);
  const [holdOrig, setHoldOrig] = useState(false);
  const [loupe, setLoupe] = useState<{ x: number; y: number } | null>({ x: 0.66, y: 0.48 });
  const [fixes, setFixes] = useState({ defade: true, descratch: true, dehaze: true });
  const [draggingSplit, setDraggingSplit] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const score =
    62 +
    (fixes.defade ? 15 : 0) +
    (fixes.descratch ? 11 : 0) +
    (fixes.dehaze ? 11 : 0);

  const restoredFilter = [
    fixes.defade ? "saturate(1)" : "sepia(0.42)",
    fixes.dehaze ? "contrast(1.04) brightness(1)" : "contrast(0.76) brightness(1.08)",
  ].join(" ");

  function updateCoords(e: React.PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el) return { x: 0.5, y: 0.5 };
    const r = el.getBoundingClientRect();
    return {
      x: Math.max(0.03, Math.min(0.97, (e.clientX - r.left) / r.width)),
      y: Math.max(0.05, Math.min(0.95, (e.clientY - r.top) / r.height)),
    };
  }

  return (
    <div
      className="rm-dlc"
      data-craft="darkroom-loupe-compare"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-dlc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F3F3EF;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.4cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']){background:#111214;color:#F4F4F5}
        .dlc-diag{display:flex;align-items:center;justify-content:space-between;gap:1.8cqw}
        .dlc-tags{display:flex;gap:1cqw;flex-wrap:nowrap}
        .dlc-tag{appearance:none;border:1px solid rgba(24,24,27,.18);background:transparent;color:inherit;font-size:1.7cqw;font-weight:600;padding:.65cqw 1.6cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease,color var(--settle) ease,border-color var(--settle) ease}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-tag{border-color:rgba(255,255,255,.2)}
        .dlc-tag[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-tag[aria-pressed='true']{background:#F4F4F5;color:#111214;border-color:#F4F4F5}
        .dlc-sim{display:flex;align-items:center;gap:1.2cqw;font:600 1.75cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
        .dlc-sim-bar{width:11cqw;height:1.1cqw;border-radius:99px;background:rgba(24,24,27,.12);overflow:hidden}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-sim-bar{background:rgba(255,255,255,.16)}
        .dlc-sim-bar i{display:block;height:100%;background:#E0311F;transition:width var(--settle) cubic-bezier(.2,.82,.24,1)}
        .dlc-canvas{position:relative;flex:1;min-height:0;border-radius:1.8cqw;overflow:hidden;border:1px solid rgba(24,24,27,.14);cursor:crosshair;touch-action:none}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-canvas{border-color:rgba(255,255,255,.18)}
        .dlc-layer{position:absolute;inset:0;transition:filter var(--settle) ease,opacity var(--settle) ease}
        .dlc-split-line{position:absolute;top:0;bottom:0;width:2px;background:#E0311F;transform:translateX(-50%);pointer-events:none;z-index:4}
        .dlc-handle{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:6.2cqw;height:6.2cqw;border-radius:50%;background:#E0311F;color:#fff;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.28);font-size:2.4cqw;font-weight:700}
        .dlc-loupe{position:absolute;width:22cqw;height:22cqw;border-radius:50%;transform:translate(-50%,-50%);overflow:hidden;border:2px solid #E0311F;box-shadow:0 12px 28px -8px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.7);pointer-events:none;z-index:5;background:#ECEEEB}
        .dlc-loupe-inner{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 0}
        .dlc-loupe-cross{position:absolute;inset:0;pointer-events:none}
        .dlc-loupe-cross::before,.dlc-loupe-cross::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(224,49,31,.6)}
        .dlc-loupe-cross::before{width:4cqw;height:1px}
        .dlc-loupe-cross::after{width:1px;height:4cqw}
        .dlc-loupe-badge{position:absolute;bottom:1.4cqw;left:50%;transform:translateX(-50%);background:#18181B;color:#fff;font:700 1.45cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.35cqw .9cqw;border-radius:99px;font-variant-numeric:tabular-nums}
        .dlc-foot{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .dlc-seg{display:inline-flex;padding:.45cqw;border-radius:99px;background:rgba(24,24,27,.08);gap:.4cqw}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-seg{background:rgba(255,255,255,.09)}
        .dlc-seg button{appearance:none;border:0;background:transparent;color:inherit;font-size:1.75cqw;font-weight:600;padding:.7cqw 2cqw;border-radius:99px;cursor:pointer;transition:background var(--settle) ease,color var(--settle) ease}
        .dlc-seg button[aria-pressed='true']{background:#18181B;color:#fff}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-seg button[aria-pressed='true']{background:#F4F4F5;color:#111214}
        .dlc-hold{appearance:none;border:1px solid rgba(24,24,27,.22);background:transparent;color:inherit;font-size:1.75cqw;font-weight:650;padding:.75cqw 2.2cqw;border-radius:99px;cursor:pointer;display:inline-flex;align-items:center;gap:1cqw;transition:background 120ms ease,color 120ms ease,border-color 120ms ease}
        :is([data-theme='dark'] .rm-dlc,.rm-dlc[data-dark='true']) .dlc-hold{border-color:rgba(255,255,255,.24)}
        .dlc-hold-dot{width:1.3cqw;height:1.3cqw;border-radius:50%;background:currentColor;opacity:.45}
        .dlc-hold.is-on{background:#E0311F;color:#fff;border-color:#E0311F}
        .dlc-hold.is-on .dlc-hold-dot{opacity:1;background:#fff}
      `}</style>

      <div className="dlc-diag">
        <div className="dlc-tags" role="group" aria-label={lang === "zh" ? "诊断修复项" : "Restoration fixes"}>
          <button
            type="button"
            className="dlc-tag"
            aria-pressed={fixes.defade}
            onClick={() => setFixes((f) => ({ ...f, defade: !f.defade }))}
          >
            {lang === "zh" ? "去褪色" : "Defade"}
          </button>
          <button
            type="button"
            className="dlc-tag"
            aria-pressed={fixes.descratch}
            onClick={() => setFixes((f) => ({ ...f, descratch: !f.descratch }))}
          >
            {lang === "zh" ? "除划痕" : "Descratch"}
          </button>
          <button
            type="button"
            className="dlc-tag"
            aria-pressed={fixes.dehaze}
            onClick={() => setFixes((f) => ({ ...f, dehaze: !f.dehaze }))}
          >
            {lang === "zh" ? "清雾化" : "Dehaze"}
          </button>
        </div>
        <div className="dlc-sim">
          <div className="dlc-sim-bar">
            <i style={{ width: `${holdOrig ? 0 : score}%` }} />
          </div>
          <span>{holdOrig ? "0%" : `${score}%`}</span>
        </div>
      </div>

      <div
        ref={stageRef}
        className="dlc-canvas"
        onPointerDown={(e) => {
          const p = updateCoords(e);
          if (mode === "slider") {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDraggingSplit(true);
            setSplit(p.x);
          } else {
            setLoupe(p);
          }
        }}
        onPointerMove={(e) => {
          const p = updateCoords(e);
          if (mode === "slider" && draggingSplit) {
            setSplit(p.x);
          } else if (mode === "loupe") {
            setLoupe(p);
          }
        }}
        onPointerUp={() => setDraggingSplit(false)}
        onPointerCancel={() => setDraggingSplit(false)}
        onPointerLeave={() => {
          setDraggingSplit(false);
        }}
      >
        <div className="dlc-layer" style={{ filter: restoredFilter }}>
          <SwissPlateArt
            variant="fixed"
            scratched={!fixes.descratch}
            clipPrefix={uid}
          />
        </div>

        <div
          className="dlc-layer"
          style={{
            opacity: holdOrig ? 1 : mode === "slider" ? 1 : 0,
            clipPath:
              holdOrig || mode !== "slider"
                ? "inset(0 0 0 0)"
                : `inset(0 ${(1 - split) * 100}% 0 0)`,
            pointerEvents: "none",
          }}
        >
          <SwissPlateArt variant="orig" scratched={true} clipPrefix={`${uid}-o`} />
        </div>

        {mode === "slider" && !holdOrig && (
          <div className="dlc-split-line" style={{ left: `${split * 100}%` }}>
            <div className="dlc-handle">⇄</div>
          </div>
        )}

        {mode === "loupe" && !holdOrig && loupe && (
          <div
            className="dlc-loupe"
            style={{ left: `${loupe.x * 100}%`, top: `${loupe.y * 100}%` }}
          >
            <div
              className="dlc-loupe-inner"
              style={{
                width: `${100}%`,
                height: `${100}%`,
                filter: restoredFilter,
              }}
            >
              <svg
                viewBox={`${loupe.x * 320 - (320 / (zoom * 4.2))} ${loupe.y * 190 - (190 / (zoom * 2.5))} ${(320 / (zoom * 4.2)) * 2} ${(190 / (zoom * 2.5)) * 2}`}
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`${uid}-z-sky`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ECEEEB" />
                    <stop offset="100%" stopColor="#D5D9D7" />
                  </linearGradient>
                </defs>
                <rect width="320" height="190" fill={`url(#${uid}-z-sky)`} />
                {Array.from({ length: 8 }, (_, i) => (
                  <line key={`zv${i}`} x1={i * 40 + 20} y1="0" x2={i * 40 + 20} y2="190" stroke="#18181B" strokeOpacity="0.08" strokeWidth="0.6" />
                ))}
                {Array.from({ length: 5 }, (_, i) => (
                  <line key={`zh${i}`} x1="0" y1={i * 38 + 19} x2="320" y2={i * 38 + 19} stroke="#18181B" strokeOpacity="0.08" strokeWidth="0.6" />
                ))}
                <rect x="44" y="34" width="108" height="156" fill="#222428" />
                <rect x="152" y="64" width="124" height="126" fill="#3A3E44" />
                {[0, 1, 2].map((col) =>
                  [0, 1, 2, 3].map((row) => (
                    <rect key={`zw-${col}-${row}`} x={60 + col * 28} y={52 + row * 28} width="16" height="18" fill="#F5F5F2" opacity="0.92" />
                  )),
                )}
                <path d="M180 190 L180 124 A34 34 0 0 1 248 124 L248 190 Z" fill="#EFEFEA" />
                <path d="M196 190 L196 128 A18 18 0 0 1 232 128 L232 190 Z" fill="#18181B" />
                <circle cx="214" cy="90" r="12" fill="#E0311F" opacity="0.95" />
                <line x1="44" y1="156" x2="276" y2="156" stroke="#E0311F" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.9" />
                <text x="14" y="22" fill="#18181B" fontSize="8.5" fontFamily="ui-monospace, SFMono-Regular, monospace" fontWeight="600" letterSpacing="0.8">F/8 · 1/125 · ISO 100</text>
                <text x="236" y="22" fill="#E0311F" fontSize="8.5" fontFamily="ui-monospace, SFMono-Regular, monospace" fontWeight="700" letterSpacing="0.8">RESTORED</text>
                {!fixes.descratch && (
                  <g stroke="#FFFFFF" strokeOpacity="0.42">
                    <line x1="94" y1="0" x2="88" y2="190" strokeWidth="0.9" />
                    <line x1="208" y1="0" x2="213" y2="190" strokeWidth="0.6" strokeDasharray="16 8 4 10" />
                    <circle cx="132" cy="74" r="1.4" fill="#F8F3E8" stroke="none" />
                    <circle cx="242" cy="52" r="1.8" fill="#F8F3E8" stroke="none" />
                    <circle cx="66" cy="142" r="1.1" fill="#F8F3E8" stroke="none" />
                  </g>
                )}
              </svg>
            </div>
            <div className="dlc-loupe-cross" />
            <span className="dlc-loupe-badge">{Math.round(zoom * 100)}%</span>
          </div>
        )}
      </div>

      <div className="dlc-foot">
        <div className="dlc-seg" role="group" aria-label={lang === "zh" ? "对比模式" : "Compare mode"}>
          <button
            type="button"
            aria-pressed={mode === "loupe"}
            onClick={() => setMode("loupe")}
          >
            {lang === "zh" ? "放大镜" : "Loupe"}
          </button>
          <button
            type="button"
            aria-pressed={mode === "slider"}
            onClick={() => setMode("slider")}
          >
            {lang === "zh" ? "拉帘" : "Slider"}
          </button>
        </div>

        <button
          type="button"
          className={"dlc-hold" + (holdOrig ? " is-on" : "")}
          aria-pressed={holdOrig}
          onPointerDown={() => setHoldOrig(true)}
          onPointerUp={() => setHoldOrig(false)}
          onPointerLeave={() => setHoldOrig(false)}
          onPointerCancel={() => setHoldOrig(false)}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") setHoldOrig(true);
          }}
          onKeyUp={() => setHoldOrig(false)}
        >
          <span className="dlc-hold-dot" />
          {lang === "zh" ? "按住看原图" : "Hold Original"}
        </button>
      </div>
    </div>
  );
}
