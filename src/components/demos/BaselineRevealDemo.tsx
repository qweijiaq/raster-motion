"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/preferences";

export interface BaselineRevealDemoProps {
  lang: Lang;
  sceneId: string;
  duration: number;
  stagger: number;
  speedScale?: number;
  replayKey?: number;
  reducedMotion?: boolean;
  autoPlayOnce?: boolean;
  storageKey?: string;
  compact?: boolean;
}

export function BaselineRevealDemo({
  lang,
  sceneId,
  duration,
  stagger,
  speedScale = 1,
  replayKey = 0,
  reducedMotion = false,
  autoPlayOnce = false,
  storageKey,
  compact = false,
}: BaselineRevealDemoProps) {
  const sea = sceneId === "editorial";
  const zh = lang === "zh";
  const lines = sea
    ? zh
      ? ["潮水", "来信"]
      : ["Tidal", "Letters"]
    : zh
      ? ["阿尔卑斯", "山间手记"]
      : ["Alpine", "Notes"];
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [playId, setPlayId] = useState(0);
  const [ready, setReady] = useState(!autoPlayOnce || reducedMotion);
  const hasAutoRef = useRef(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || !autoPlayOnce) {
      setReady(true);
      return;
    }
    if (storageKey) {
      try {
        if (window.sessionStorage.getItem(storageKey) === "1") {
          hasAutoRef.current = true;
          setReady(true);
          return;
        }
      } catch {
        // ignore
      }
    }
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAutoRef.current) {
          hasAutoRef.current = true;
          setReady(true);
          setPlayId((c) => c + 1);
          try {
            if (storageKey) window.sessionStorage.setItem(storageKey, "1");
          } catch {
            // ignore
          }
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoPlayOnce, storageKey, reducedMotion]);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (reducedMotion) return;
    setReady(true);
    setPlayId((c) => c + 1);
  }, [replayKey, sceneId, lang, reducedMotion, duration, stagger]);

  const dur = Math.round(duration / speedScale);
  const stag = Math.round(Math.min(stagger, duration * 0.16) / speedScale);
  const ease = "cubic-bezier(.25,.52,.18,1)";
  return (
    <div ref={wrapperRef} className="landscape">
      <button
        onClick={() => setPlayId((n) => n + 1)}
        aria-label={zh ? "重播标题" : "Replay title"}
        style={{
          backgroundImage:
            "linear-gradient(85deg,#05132680,transparent 85%),url(/plates/" +
            (sea ? "sea" : "ridge") +
            ".jpg)",
        }}
      >
        <span className="flex items-center gap-2">
          <svg width="24" viewBox="0 0 32 18" fill="white" aria-hidden>
            <path d="M0 17 10 1l4 6-6 10zm11 0L21 1l11 16z" />
          </svg>
          {zh ? "野外手记" : "Field Journal"}
        </span>
        <strong key={playId} aria-label={lines.join(" ")}>
          {lines.map((line, i) => (
            <span key={i} aria-hidden>
              <span
                style={
                  reducedMotion || !ready || !playId
                    ? undefined
                    : {
                        animation: `rm-baseline-in ${dur}ms ${ease} ${i * stag}ms both`,
                      }
                }
              >
                {line}
              </span>
            </span>
          ))}
        </strong>
        <span className="flex items-center justify-between">
          <span>
            {sea ? "Vol. 02   /   Atlantic" : "Vol. 01   /   Altitude"}
          </span>
          <svg
            viewBox="0 0 24 24"
            width="19"
            stroke="white"
            fill="none"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M4 11a8 8 0 1 1 2 6M4 4v7h7" />
          </svg>
        </span>
      </button>
    </div>
  );
}
