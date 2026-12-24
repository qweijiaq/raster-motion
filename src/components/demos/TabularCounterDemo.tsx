"use client";

import React, { useState } from "react";
import type { Lang } from "@/lib/preferences";

export interface TabularCounterDemoProps {
  lang: Lang;
  sceneId: string;
  duration: number;
  digitStagger: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

const DATASETS = {
  kpi: [
    { tag: "Q1", val: "24816", note: { en: "Archived", zh: "已归档" } },
    { tag: "Q2", val: "36790", note: { en: "Archived", zh: "已归档" } },
    { tag: "Q3", val: "52360", note: { en: "Archived", zh: "已归档" } },
  ],
  edition: [
    { tag: "1928", val: "01500", note: { en: "Copies", zh: "印数" } },
    { tag: "1981", val: "08400", note: { en: "Copies", zh: "印数" } },
    { tag: "2026", val: "12960", note: { en: "Copies", zh: "印数" } },
  ],
};

export function TabularCounterDemo({
  lang,
  sceneId,
  duration,
  digitStagger,
  speedScale = 1,
  reducedMotion = false,
  compact = false,
}: TabularCounterDemoProps) {
  const sets = sceneId === "edition" ? DATASETS.edition : DATASETS.kpi;
  const [idx, setIdx] = useState(0);
  const current = sets[idx] ?? sets[0];

  const dur = reducedMotion ? 0 : Math.round(duration / speedScale);
  const stag = reducedMotion
    ? 0
    : Math.round(Math.min(digitStagger, duration * 0.055) / speedScale);

  const edition = sceneId === "edition";
  const zh = lang === "zh";
  const charts = [
    "M0 61 8 57 16 60 25 46 33 50 41 39 48 42 60 31 69 36 78 30 89 50 98 43 105 45 115 35 124 37 134 24 143 27 150 16 158 23 167 19 175 26 183 20 191 25 205 10 212 14 220 5",
    "M0 53 8 57 16 50 25 52 33 29 41 32 48 30 60 36 69 24 78 34 89 39 98 30 105 35 115 17 124 21 134 12 143 27 150 20 158 33 167 23 175 25 183 19 191 12 205 20 212 8 220 4",
    "M0 61 8 48 16 56 25 33 33 28 41 31 48 22 60 28 69 24 78 26 89 35 98 29 105 37 115 39 124 34 134 42 143 38 150 27 158 35 167 23 175 20 183 26 191 18 205 13 212 16 220 5",
  ];
  const id = React.useId().replace(/:/g, "");
  return (
    <div className="metrics">
      <section>
        <div className="flex items-center justify-between">
          <span>
            {edition
              ? zh
                ? "发行量"
                : "Print run"
              : zh
                ? "总收入"
                : "Total revenue"}
          </span>
          <div className="period">
            {sets.map((s, i) => (
              <button
                key={i}
                aria-pressed={idx === i}
                onClick={() => setIdx(i)}
              >
                {s.tag}
              </button>
            ))}
          </div>
        </div>
        <div
          className="amount"
          aria-live="polite"
          aria-label={
            (edition ? "" : "$") + Number(current.val).toLocaleString("en-US")
          }
        >
          {!edition && "$"}
          {current.val.split("").map((ch, col) => (
            <React.Fragment key={col}>
              {col === 2 && ","}
              <span className="reel" aria-hidden>
                <span
                  style={{
                    transform: `translateY(-${Number(ch)}em)`,
                    transition: `transform ${dur}ms cubic-bezier(.28,.04,.18,1) ${col * stag}ms`,
                  }}
                >
                  {Array.from({ length: 10 }, (_, n) => (
                    <span key={n}>{n}</span>
                  ))}
                </span>
              </span>
            </React.Fragment>
          ))}
        </div>
        <svg viewBox="0 0 220 69" aria-hidden>
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="var(--ink-secondary)" stopOpacity=".24" />
              <stop
                offset="1"
                stopColor="var(--ink-secondary)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d={charts[idx] + " V69 H0 Z"}
            fill={`url(#${id})`}
            style={{
              transition: `d ${dur + stag * 4}ms cubic-bezier(.28,.04,.18,1)`,
            }}
          />
          <path
            d={charts[idx]}
            stroke="var(--ink-primary)"
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="none"
            style={{
              transition: `d ${dur + stag * 4}ms cubic-bezier(.28,.04,.18,1)`,
            }}
          />
        </svg>
      </section>
    </div>
  );
}
