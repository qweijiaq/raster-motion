"use client";
import { useEffect, useRef, useState } from "react";
import { Track } from "./Controls";

type Cue = (
  selector: string,
  frames: Keyframe[],
  start: number,
  span: number,
  stagger?: number,
  ease?: string,
) => void;
const settle = "cubic-bezier(.18,.8,.22,1)";
function develop(cue: Cue) {
  cue(
    ".print-view>div, .contact>div",
    [
      { clipPath: "inset(0 94% 0 0)", filter: "grayscale(1) brightness(.68)" },
      {
        clipPath: "inset(0)",
        filter: "grayscale(1) brightness(.9)",
        offset: 0.53,
      },
      { clipPath: "inset(0)", filter: "grayscale(0) brightness(1)" },
    ],
    0,
    1450,
    48,
    "cubic-bezier(.4,0,.2,1)",
  );
  cue(
    ".print-view h2,.print-view small",
    [
      { clipPath: "inset(100% 0 0)", translate: "0 .55em" },
      { clipPath: "inset(0)", translate: "0 0" },
    ],
    870,
    670,
    105,
  );
  cue(
    ".film button",
    [{ translate: "0 55%", opacity: 0 }, { translate: "0 0" }],
    1030,
    470,
    54,
  );
}
function lowerArm(cue: Cue) {
  cue(
    ".record",
    [{ rotate: "-172deg" }, { rotate: "0deg" }],
    0,
    2100,
    0,
    "cubic-bezier(.2,.02,.3,1)",
  );
  cue(
    ".arm",
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(24deg)", offset: 0.36 },
      { transform: "rotate(27deg)", offset: 0.72 },
      { transform: "rotate(0deg)" },
    ],
    60,
    1960,
    0,
    "ease-in-out",
  );
  cue(
    ".sound-strip [role=slider]",
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    360,
    1300,
  );
  cue(
    ".queue .track-row,.spoken button",
    [
      { translate: "0 12px", opacity: 0 },
      { translate: "0 0", opacity: 1 },
    ],
    1000,
    540,
    90,
  );
}
function buildYear(cue: Cue) {
  cue(
    ".annual-total b",
    [
      { clipPath: "inset(100% 0 0)", translate: "0 .45em" },
      { clipPath: "inset(0)", translate: "0 0" },
    ],
    0,
    720,
  );
  cue(
    ".year:not(.line) button span",
    [
      { scale: "1 0", transformOrigin: "50% 100%" },
      { scale: "1 1", transformOrigin: "50% 100%" },
    ],
    200,
    850,
    74,
  );
  cue(
    ".year.line svg",
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    200,
    1320,
    0,
    "linear",
  );
  cue(
    ".year.line button span",
    [{ opacity: 0 }, { opacity: 1 }],
    245,
    290,
    110,
  );
  cue(
    ".year em,.reading-delta",
    [{ translate: "0 12px", opacity: 0 }, { translate: "0 0" }],
    1310,
    480,
    20,
  );
  cue(
    ".proportions",
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    1280,
    710,
  );
}
function printTicket(cue: Cue) {
  cue(
    ".admission",
    [
      { translate: "0 103%", rotate: "8deg" },
      { translate: "0 -2%", rotate: "-1deg", offset: 0.74 },
      { translate: "0 0", rotate: "0deg" },
    ],
    0,
    1120,
  );
  cue(
    ".admission .ticket-art path:not(:first-child)",
    [{ transform: "translateY(205px)" }, { transform: "translateY(0)" }],
    480,
    610,
    44,
  );
  cue(
    ".admission .issue-row:nth-last-child(-n+2)",
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    1140,
    620,
    210,
  );
}
const scores: Record<string, [(cue: Cue) => void, string, string, string]> = {
  photography: [develop, "开幅", "显影", "底片归位"],
  music: [lowerArm, "起转", "落针", "回臂"],
  data: [buildYear, "总量", "逐月展开", "读数"],
  forms: [printTicket, "出票", "印刷", "落款"],
};
const duration = 2100;
export function Score({
  slug,
  enabled = true,
  autoDemo = false,
  reducedMotion = false,
}: {
  slug: string;
  enabled?: boolean;
  autoDemo?: boolean;
  reducedMotion?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const [value, set] = useState(duration);
  const [running, run] = useState(false);
  const clock = useRef(duration);
  const tracks = useRef<Animation[]>([]);
  const raf = useRef(0);
  const taken = useRef(false);
  const recipe = scores[slug];
  function stop() {
    cancelAnimationFrame(raf.current);
    run(false);
  }
  function clear() {
    stop();
    tracks.current.forEach((a) => a.cancel());
    tracks.current = [];
    clock.current = duration;
    set(duration);
  }
  function prepare() {
    if (tracks.current.length || !ref.current) return;
    const stage = ref.current.nextElementSibling!;
    recipe[0]((selector, frames, start, span, stagger = 0, ease = settle) => {
      const items = stage.querySelectorAll(selector);
      items.forEach((item, i) => {
        const delay =
          start +
          Math.min(
            i * stagger,
            ((duration - span - start) * i) / Math.max(1, items.length - 1),
          );
        const animation = item.animate(frames, {
          duration: span,
          delay,
          easing: ease,
          fill: "both",
        });
        animation.pause();
        tracks.current.push(animation);
      });
    });
  }
  function seek(ms: number) {
    prepare();
    clock.current = ms;
    set(ms);
    tracks.current.forEach((a) => (a.currentTime = ms));
    if (ms >= duration) clear();
  }
  function play() {
    if (clock.current >= duration) seek(0);
    const start = performance.now() - clock.current;
    run(true);
    function frame(now: number) {
      seek(Math.max(0, Math.min(duration, now - start)));
      if (clock.current < duration) raf.current = requestAnimationFrame(frame);
    }
    raf.current = requestAnimationFrame(frame);
  }
  useEffect(() => {
    const bar = ref.current;
    if (!bar || !enabled || reducedMotion) return;
    const stage = bar.nextElementSibling!;
    const take = () => {
      taken.current = true;
      clear();
    };
    const hide = () => {
      if (document.hidden) take();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && tracks.current.length) clear();
      },
      { threshold: 0 },
    );
    io.observe(stage);
    const events = ["pointerdown", "keydown", "focusin", "dragenter"];
    events.forEach((e) => stage.addEventListener(e, take, true));
    document.addEventListener("visibilitychange", hide);
    const timer = window.setTimeout(() => {
      if (
        autoDemo &&
        !taken.current &&
        !document.hidden &&
        stage.getBoundingClientRect().top < innerHeight &&
        stage.getBoundingClientRect().bottom > 0 &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        play();
    }, 16);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      events.forEach((e) => stage.removeEventListener(e, take, true));
      document.removeEventListener("visibilitychange", hide);
      clear();
    };
  }, [enabled, autoDemo, reducedMotion, slug]);
  if (!recipe || reducedMotion || !enabled) return null;
  return (
    <div
      className="score"
      ref={ref}
      onPointerDown={() => (taken.current = true)}
      onKeyDown={() => (taken.current = true)}
    >
      <button
        aria-label={
          running ? "暂停动效" : value === duration ? "重播动效" : "继续动效"
        }
        onClick={() => (running ? stop() : play())}
      >
        <svg
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill="currentColor"
          aria-hidden
        >
          <path
            d={running ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 2L18 10 5 18Z"}
          />
        </svg>
        {value === duration
          ? "重播动效"
          : recipe[value < 630 ? 1 : value < 1460 ? 2 : 3]}
      </button>
      <Track
        label="动效进度"
        value={value}
        max={duration}
        step={50}
        set={(n) => {
          stop();
          seek(n);
        }}
        desc={Math.round(value) + " 毫秒"}
      />
      <output>{(value / 1000).toFixed(2)} s</output>
    </div>
  );
}
