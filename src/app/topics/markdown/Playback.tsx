"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePreferences } from "@/lib/preferences";

type Transport = {
  seek: (fraction: number) => void;
  play: (restart?: boolean) => void;
  pause: () => void;
};
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Only drive the example's own keyframes. Hover, disclosure and input feedback
// are still live when the timeline is paused.
export function Playback({
  children,
  sample,
  index,
}: {
  children: ReactNode;
  sample: string;
  index: number;
}) {
  const { lang } = usePreferences();
  const zh = lang === "zh";
  const ref = useRef<HTMLDivElement>(null),
    rail = useRef<HTMLDivElement>(null),
    time = useRef<HTMLOutputElement>(null);
  const slow = useRef(false),
    clock = useRef<Transport | null>(null);
  const [speed, changeSpeed] = useState(false);
  const [state, set] = useState<
    "playing" | "paused" | "finished" | "reduced" | "empty"
  >("playing");
  useLayoutEffect(() => {
    const host = ref.current!,
      track = rail.current!,
      readout = time.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function start() {
      cancelAnimationFrame(frame);
      const tracks = host
        .getAnimations({ subtree: true })
        .filter(
          (a) =>
            a instanceof CSSAnimation && a.animationName.startsWith("raster-"),
        );
      const duration = Math.max(
        0,
        ...tracks.map((a) => Number(a.effect?.getComputedTiming().endTime)),
      );
      let t = 0,
        last = 0;
      const draw = (next: number) => {
        t = Math.min(duration, Math.max(0, next));
        tracks.forEach((a) => {
          a.currentTime = t;
        });
        track.style.setProperty(
          "--elapsed",
          String(duration ? t / duration : 0),
        );
        track.setAttribute("aria-valuemax", String(duration));
        track.setAttribute("aria-valuenow", String(Math.round(t)));
        track.setAttribute(
          "aria-valuetext",
          Math.round(t) + " 毫秒，共 " + duration + " 毫秒",
        );
        readout.textContent = Math.round(t) + " / " + duration + " ms";
      };
      clock.current = null;
      if (!duration || preference.matches) {
        set(preference.matches ? "reduced" : "empty");
        return;
      }
      tracks.forEach((a) => a.pause());
      function tick(now: number) {
        draw(t + Math.max(0, now - last) / (slow.current ? 3 : 1));
        last = now;
        if (t < duration) frame = requestAnimationFrame(tick);
        else set("finished");
      }
      clock.current = {
        pause() {
          cancelAnimationFrame(frame);
          set("paused");
        },
        seek(fraction) {
          cancelAnimationFrame(frame);
          draw(clamp(fraction) * duration);
          set(t >= duration ? "finished" : "paused");
        },
        play(restart = false) {
          cancelAnimationFrame(frame);
          if (restart || t >= duration) draw(0);
          last = performance.now();
          set("playing");
          frame = requestAnimationFrame(tick);
        },
      };
      clock.current.play(true);
    }
    start();
    preference.addEventListener("change", start);
    return () => {
      preference.removeEventListener("change", start);
      cancelAnimationFrame(frame);
      clock.current = null;
    };
  }, [sample, index]);
  const disabled = state === "empty" || state === "reduced";
  function seek(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    clock.current?.seek((e.clientX - r.left) / r.width);
  }
  return (
    <section
      className="motion-proof"
      aria-label="动效样张"
      data-format={index + 1}
    >
      <div className="stage-bed" ref={ref}>
        {children}
      </div>
      <div className="sample-row transport" hidden={disabled}>
        <button
          className="run-stop"
          disabled={disabled}
          aria-label={state === "playing" ? "暂停动效" : "播放动效"}
          onClick={() =>
            state === "playing" ? clock.current?.pause() : clock.current?.play()
          }
        >
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={
                state === "playing"
                  ? "M4 2h4v16H4zm8 0h4v16h-4z"
                  : "M4 2l14 8-14 8z"
              }
            />
          </svg>
        </button>
        <div
          className="scrub"
          ref={rail}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label="动效进度"
          aria-valuemin={0}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            seek(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e);
          }}
          onKeyDown={(e) => {
            const n =
              Number(e.currentTarget.getAttribute("aria-valuenow")) /
              Number(e.currentTarget.getAttribute("aria-valuemax"));
            const step = e.shiftKey ? 0.1 : 0.02;
            const positions: Record<string, number> = {
              Home: 0,
              End: 1,
              ArrowRight: n + step,
              ArrowLeft: n - step,
              ArrowUp: n + step,
              ArrowDown: n - step,
            };
            if (e.key in positions) {
              e.preventDefault();
              clock.current?.seek(positions[e.key]);
            }
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              if (state === "playing") clock.current?.pause();
              else clock.current?.play();
            }
          }}
        >
          <i />
        </div>
        <output aria-live="off" ref={time} />
        <button
          disabled={disabled}
          aria-pressed={speed}
          onClick={() => {
            slow.current = !slow.current;
            changeSpeed(slow.current);
            if (state === "finished") clock.current?.play(true);
          }}
        >
          {zh ? "慢放" : "Slow"}
        </button>
        <button disabled={disabled} onClick={() => clock.current?.play(true)}>
          {zh ? "重播" : "Replay"}{" "}
          <svg
            aria-hidden
            viewBox="0 0 18 18"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M3 8a6.3 6.3 0 1 1 1 5M3 2v6h6" />
          </svg>
        </button>
      </div>
      {disabled && (
        <div className="transport-note">
          {state === "reduced"
            ? zh
              ? "已跟随系统减少动态效果"
              : "Following system reduced-motion setting"
            : zh
              ? "样张中没有这种格式，恢复原样后可重播。"
              : "This format is absent in the sample. Reset to replay."}
        </div>
      )}
    </section>
  );
}
