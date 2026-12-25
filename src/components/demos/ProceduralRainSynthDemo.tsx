"use client";
import React, { useEffect, useId, useMemo, useRef, useState } from "react";

const PRESETS = [
  { id: "drizzle", zh: "细雨", en: "Drizzle", hz: 1100 },
  { id: "rain", zh: "中雨", en: "Rain", hz: 2200 },
  { id: "storm", zh: "大雨", en: "Heavy", hz: 3000 },
];

type AudioHandles = {
  ctx: AudioContext;
  lowpass: BiquadFilterNode;
  master: GainNode;
  lfoGain: GainNode;
};

export function ProceduralRainSynthDemo({
  sceneId = "dark",
  lang = "zh",
  duration = 350,
  lfoDepth = 420,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lfoDepth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [cutoff, setCutoff] = useState(2200);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [activeVis, setActiveVis] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioHandles | null>(null);
  const rafRef = useRef<number | null>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const liveHz = Math.round(Math.max(480, Math.min(3600, cutoff + Math.sin(phase) * lfoDepth)));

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
    if (reducedMotion || !activeVis) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => p + dt * (playing ? 1.8 : 0.85));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, reducedMotion, activeVis]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    try {
      a.lowpass.frequency.setTargetAtTime(cutoff, a.ctx.currentTime, 0.12);
      a.lfoGain.gain.setTargetAtTime(lfoDepth, a.ctx.currentTime, 0.12);
    } catch {
      /* ignore Web Audio teardown race */
    }
  }, [cutoff, lfoDepth]);

  useEffect(() => {
    return () => {
      const a = audioRef.current;
      audioRef.current = null;
      if (a) {
        try {
          a.master.gain.setTargetAtTime(0, a.ctx.currentTime, 0.08);
          void a.ctx.close();
        } catch {
          /* ignore */
        }
      }
    };
  }, []);

  function toggleAudio() {
    const next = !playing;
    setPlaying(next);
    try {
      let a = audioRef.current;
      if (!a && next) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const seconds = 2;
        const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < data.length; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          data[i] = last * 3.2;
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 260;

        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = cutoff;
        lp.Q.value = 0.6;

        const master = ctx.createGain();
        master.gain.value = 0;

        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.06;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = lfoDepth;
        lfo.connect(lfoGain).connect(lp.frequency);

        src.connect(hp).connect(lp).connect(master).connect(ctx.destination);
        src.start();
        lfo.start();
        a = { ctx, lowpass: lp, master, lfoGain };
        audioRef.current = a;
      }
      if (a) {
        if (next && a.ctx.state === "suspended") void a.ctx.resume();
        const tau = Math.max(0.08, ms / 1000);
        a.master.gain.cancelScheduledValues(a.ctx.currentTime);
        a.master.gain.setTargetAtTime(next ? 0.28 : 0, a.ctx.currentTime, tau);
      }
    } catch {
      /* keep visual synth running if audio API blocked */
    }
  }

  function updateFromPointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setCutoff(Math.round(900 + ratio * 2300));
  }

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = t * 320;
      const hz = 120 + t * 3880;
      const hpGain = hz < 260 ? Math.pow(hz / 260, 1.8) : 1;
      const lpGain = hz > liveHz ? Math.exp(-((hz - liveHz) / 680)) : 1;
      const ripple = Math.sin(t * 14 + phase * 1.4) * (playing ? 3.5 : 1.8);
      const y = 132 - Math.max(0.04, hpGain * lpGain) * 86 + ripple;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [liveHz, phase, playing]);

  const lpfX = ((liveHz - 120) / 3880) * 320;
  const hpfX = ((260 - 120) / 3880) * 320;

  return (
    <div
      ref={rootRef}
      className="rm-prs"
      data-craft="procedural-rain-synth"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-prs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F3F4F6;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.4cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-prs,.rm-prs[data-dark='true']){background:#0D1014;color:#F4F4F5}
        .prs-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .prs-btn{appearance:none;border:0;background:#18181B;color:#fff;font-size:1.8cqw;font-weight:650;padding:.8cqw 2.4cqw;border-radius:99px;cursor:pointer;display:inline-flex;align-items:center;gap:1cqw;white-space:nowrap;transition:background var(--settle) ease,transform 140ms ease}
        :is([data-theme='dark'] .rm-prs,.rm-prs[data-dark='true']) .prs-btn{background:#F4F4F5;color:#0D1014}
        .prs-btn[aria-pressed='true']{background:#E0311F;color:#fff}
        .prs-dot{width:1.3cqw;height:1.3cqw;border-radius:50%;background:currentColor;opacity:.55}
        .prs-btn[aria-pressed='true'] .prs-dot{opacity:1;box-shadow:0 0 1.4cqw #fff}
        .prs-read{font:600 1.75cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.8;font-variant-numeric:tabular-nums;white-space:nowrap}
        .prs-stage{position:relative;flex:1;min-height:0;border-radius:1.8cqw;overflow:hidden;border:1px solid rgba(24,24,27,.12);background:#FFFFFF;cursor:ew-resize;touch-action:none}
        :is([data-theme='dark'] .rm-prs,.rm-prs[data-dark='true']) .prs-stage{border-color:rgba(255,255,255,.14);background:#141922}
        .prs-hint{position:absolute;left:2.4cqw;top:2cqw;font:600 1.55cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.58;pointer-events:none}
        .prs-foot{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .prs-presets{display:flex;gap:1cqw}
        .prs-presets button{appearance:none;border:1px solid rgba(24,24,27,.16);background:transparent;color:inherit;font-size:1.7cqw;font-weight:600;padding:.65cqw 1.8cqw;border-radius:99px;cursor:pointer;font-variant-numeric:tabular-nums;transition:background var(--settle) ease,color var(--settle) ease,border-color var(--settle) ease}
        :is([data-theme='dark'] .rm-prs,.rm-prs[data-dark='true']) .prs-presets button{border-color:rgba(255,255,255,.18)}
        .prs-presets button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-prs,.rm-prs[data-dark='true']) .prs-presets button[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
        .prs-spec{font:600 1.6cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.68;font-variant-numeric:tabular-nums;white-space:nowrap}
      `}</style>

      <div className="prs-head">
        <button
          type="button"
          className="prs-btn"
          aria-pressed={playing}
          onClick={toggleAudio}
        >
          <span className="prs-dot" />
          {playing
            ? lang === "zh"
              ? "停止合成雨声"
              : "Stop Rain Synth"
            : lang === "zh"
              ? "合成雨声 ON"
              : "Rain Synth ON"}
        </button>
        <span className="prs-read">
          LPF {liveHz} Hz · LFO ±{lfoDepth}
        </span>
      </div>

      <div
        ref={stageRef}
        className="prs-stage"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updateFromPointer(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <span className="prs-hint">
          {lang === "zh"
            ? "左右拖拽调整低通截止频率 (900–3200Hz)"
            : "Drag horizontally to sweep LPF cutoff"}
        </span>
        <svg viewBox="0 0 320 156" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={playing ? "#E0311F" : "currentColor"} stopOpacity={playing ? "0.28" : "0.14"} />
              <stop offset="100%" stopColor={playing ? "#E0311F" : "currentColor"} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* 频率参考线 */}
          {[1000, 2000, 3000].map((hz) => {
            const x = ((hz - 120) / 3880) * 320;
            return (
              <line key={hz} x1={x} y1="24" x2={x} y2="146" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.8" />
            );
          })}

          {/* 频谱细条 */}
          {Array.from({ length: 28 }, (_, i) => {
            const t = i / 27;
            const hz = 120 + t * 3880;
            const pass = (hz < 260 ? hz / 260 : 1) * (hz > liveHz ? Math.exp(-((hz - liveHz) / 620)) : 1);
            const h = (12 + 44 * pass) * (0.55 + 0.45 * Math.abs(Math.sin(phase * 1.9 + i * 0.7)));
            return (
              <rect
                key={i}
                x={t * 308 + 6}
                y={144 - h}
                width="4"
                height={h}
                rx="1.5"
                fill={playing ? "#E0311F" : "currentColor"}
                opacity={0.14 + pass * 0.34}
              />
            );
          })}

          {/* 包络面积与曲线 */}
          <path d={`${curvePath} L320,148 L0,148 Z`} fill={`url(#${uid}-fill)`} />
          <path d={curvePath} fill="none" stroke={playing ? "#E0311F" : "currentColor"} strokeWidth="1.8" strokeLinejoin="round" />

          {/* HPF 260Hz 固定参考线 */}
          <line x1={hpfX} y1="30" x2={hpfX} y2="146" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
          {/* LPF 动态截止线 */}
          <line x1={lpfX} y1="26" x2={lpfX} y2="146" stroke="#E0311F" strokeWidth="1.6" />
          <circle cx={lpfX} cy="48" r="4" fill="#E0311F" />
        </svg>
      </div>

      <div className="prs-foot">
        <div className="prs-presets" role="group" aria-label={lang === "zh" ? "雨势预设" : "Rain presets"}>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={Math.abs(cutoff - p.hz) < 160}
              onClick={() => setCutoff(p.hz)}
            >
              {lang === "zh" ? `${p.zh} ${p.hz}` : `${p.en} ${p.hz}`}
            </button>
          ))}
        </div>
        <span className="prs-spec">
          HPF 260 · Q 0.6 · τ={(Math.max(80, ms) / 1000).toFixed(2)}s
        </span>
      </div>
    </div>
  );
}
