"use client";
import React, { useState } from "react";

export function VinylDemo({
  lang = "en",
  sceneId = "blue",
  duration = 680,
  travel = 82,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const blue = sceneId === "blue";
  const slide = open ? travel : peek ? 58 : 41;
  const grain = React.useId().replace(/:/g, "");
  const time = (reducedMotion ? 0 : duration) / speedScale;
  return (
    <button
      className="rm-sleeve"
      style={{ background: "var(--bg-stage,#fff)" }}
      aria-label={lang === "zh" ? "抽出唱片" : "Pull out record"}
      aria-pressed={open}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPeek(true);
      }}
      onPointerLeave={() => setPeek(false)}
      onClick={() => {
        setPeek(false);
        setOpen(!open);
      }}
    >
      <style>{`
 .rm-sleeve{appearance:none;display:grid;place-items:center;container-type:inline-size;width:100%;aspect-ratio:4/3;border:none;cursor:pointer;padding:0;overflow:hidden}
 .rm-sleeve>span{width:46cqw;aspect-ratio:1;position:relative;display:block;grid-area:1/1;transition-property:transform,box-shadow;transition-timing-function:cubic-bezier(.22,1,.36,1)}
 .rm-sleeve .record{border-radius:50%;box-shadow:0 1.2cqw 2cqw #17130f55,inset 0 0 0 .7cqw #121212,inset 0 0 0 .9cqw #393939;display:grid;place-items:center;background:repeating-radial-gradient(circle closest-side,#fff0 0 .3%,#ffffff24 .45%,#0005 .8%,transparent 1.1%),conic-gradient(#111,#434343 10%,#131313 19%,#090909 28%,#353535 40%,#101010 46%,#121212 51%,#494949 60%,#0e0e0e 69%,#292929 76%,#070707 86%,#373737 95%,#111)}
 .rm-sleeve .record span{display:grid;place-items:center;position:relative;border-radius:50%;width:34%;aspect-ratio:1;color:#121212;font:600 2.4cqw/1 Arial;box-shadow:0 0 0 1.7cqw #141414}
 .rm-sleeve .record span:after{content:"";position:absolute;top:47%;width:6%;height:6%;border-radius:50%;background:#101010}
 .rm-sleeve .cover{box-shadow:0 3.4cqw 4cqw -1.8cqw #23180c85,0 .65cqw .8cqw -.2cqw #0004, inset 0 0 .2cqw #0003}
 .rm-sleeve .cover:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0002,transparent 1%,#fff2 1.7%,#0001 2.2%,transparent 3%,#ffffff0a 97%,#0001)}
 .rm-sleeve svg{width:100%;display:block}
 @media(prefers-reduced-motion:reduce){.rm-sleeve>span{transition:none!important}}
 `}</style>
      <span
        className="record"
        aria-hidden
        style={{
          transitionDuration: time * (open ? 1 : peek ? 0.52 : 0.72) + "ms",
          transitionDelay: open ? "24ms" : "0ms",
          transform: `translateX(${slide / 2}%) rotate(${slide * 1.65 - 48}deg) scale(${open ? 1.015 : 1})`,
          boxShadow: open
            ? "0 2.2cqw 3.6cqw -0.6cqw #17130f66,inset 0 0 0 .7cqw #121212,inset 0 0 0 .9cqw #393939"
            : "0 1.2cqw 2cqw #17130f55,inset 0 0 0 .7cqw #121212,inset 0 0 0 .9cqw #393939",
        }}
      >
        <span style={{ background: blue ? "#eb4828" : "#ededbb" }}>
          <b>{blue ? "A" : "B"}</b>
          <b>33 ⅓</b>
        </span>
      </span>
      <span
        className="cover"
        aria-hidden
        style={{
          transitionDuration: time * (open ? 0.96 : peek ? 0.52 : 0.72) + "ms",
          transform: `translateX(${-slide / 2}%) rotate(${open ? 0 : peek ? -3 : -6}deg)`,
          boxShadow: open
            ? "0 4.2cqw 5cqw -1.6cqw #23180c94,0 .9cqw 1.2cqw -.2cqw #0004, inset 0 0 .2cqw #0003"
            : "0 3.4cqw 4cqw -1.8cqw #23180c85,0 .65cqw .8cqw -.2cqw #0004, inset 0 0 .2cqw #0003",
        }}
      >
        <svg
          viewBox="0 0 240 240"
          fill={blue ? "#191713" : "#ede3d4"}
          fontFamily="Helvetica Neue,Arial,sans-serif"
        >
          <defs>
            <filter id={grain}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".76"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
          </defs>
          <rect width="240" height="240" fill={blue ? "#ff512c" : "#23252b"} />
          <g fontWeight="600" letterSpacing="-.3" fontSize="7.5">
            <text x="14" y="19">
              RM—001
            </text>
            <text x="226" y="19" textAnchor="end">
              Stereo　33 ⅓
            </text>
          </g>
          <text
            x="10"
            y="67"
            fontSize="54"
            letterSpacing="-3.6"
            fontWeight="650"
          >
            {blue ? "Interval" : "Spheres"}
          </text>
          <text x="226" y="65" textAnchor="end" fontSize="8" fontWeight="600">
            Vol. 1
          </text>
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse
              key={i}
              cx="120"
              cy={85 + i * 5.9}
              rx={Math.sqrt(1 - ((i - 11.5) / 12) ** 2) * 109}
              ry="2.35"
              transform={`rotate(${(i - 11.5) * 0.62} 120 ${85 + i * 5.9})`}
            />
          ))}
          <rect
            width="240"
            height="240"
            filter={`url(#${grain})`}
            opacity=".32"
            style={{ mixBlendMode: "multiply" }}
          />
        </svg>
      </span>
    </button>
  );
}
