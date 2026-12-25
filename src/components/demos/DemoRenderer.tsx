"use client";

import React, { useEffect, useState } from "react";
import type { Lang } from "@/lib/preferences";
import type { MotionParams } from "@/lib/motion-registry";
import { HOT_DEMOS, type DemoComp } from "./chunks/hot";
import { CHUNK_INDEX, LOADERS, type ChunkModule } from "./chunks/manifest";

export interface DemoRendererProps {
  slug: string;
  lang: Lang;
  sceneId: string;
  params: MotionParams;
  speedScale?: number;
  replayKey?: number;
  reducedMotion?: boolean;
  autoPlayOnce?: boolean;
  storageKey?: string;
  externalProgress?: number | null;
  resetSignal?: number;
  onProgressChange?: (p: number) => void;
  compact?: boolean;
}

const chunkCache = new Map<number, Record<string, DemoComp>>();
const inflight = new Map<number, Promise<ChunkModule>>();

function resolveDemo(slug: string): DemoComp | undefined {
  const hot = HOT_DEMOS[slug];
  if (hot) return hot;
  const idx = CHUNK_INDEX[slug];
  if (idx === undefined) return undefined;
  return chunkCache.get(idx)?.[slug];
}

function loadChunk(idx: number): Promise<ChunkModule> {
  const existing = inflight.get(idx);
  if (existing) return existing;
  const promise = LOADERS[idx]().then((mod) => {
    chunkCache.set(idx, mod.DEMOS);
    inflight.delete(idx);
    return mod;
  });
  inflight.set(idx, promise);
  return promise;
}

export function DemoRenderer({
  slug,
  lang,
  sceneId,
  params,
  speedScale = 1,
  reducedMotion = false,
}: DemoRendererProps) {
  const [, setTick] = useState(0);
  const Comp = resolveDemo(slug);
  const chunkIdx = Comp ? undefined : CHUNK_INDEX[slug];

  useEffect(() => {
    if (chunkIdx === undefined || chunkCache.has(chunkIdx)) return;
    let alive = true;
    loadChunk(chunkIdx)
      .then(() => {
        if (alive) setTick((t) => t + 1);
      })
      .catch(() => {
        inflight.delete(chunkIdx);
      });
    return () => {
      alive = false;
    };
  }, [chunkIdx]);

  if (!Comp) {
    return <div className="stage-skeleton" aria-hidden="true" />;
  }

  return (
    <Comp
      {...params}
      lang={lang}
      sceneId={sceneId}
      speedScale={speedScale}
      reducedMotion={reducedMotion}
    />
  );
}
