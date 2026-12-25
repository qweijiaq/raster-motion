"use client";
import { timing } from "@/lib/motion-timing";
import React, { useEffect, useRef, useState } from "react";
import { DemoRenderer, type DemoRendererProps } from "./DemoRenderer";
import { createPortal } from "react-dom";
import { runTour } from "./tour";

import { usePreferences } from "@/lib/preferences";
export function useGuides(reduced: boolean, layoutKey: string, detail = false) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<ReadonlySet<string>>(() => new Set());
  const { autoDemo: auto, setAutoDemo: setAuto } = usePreferences();
  const touched = useRef(new Set<string>());
  const stop = React.useCallback((slug: string) => {
    setActive((old) => {
      if (!old.has(slug)) return old;
      const next = new Set(old);
      next.delete(slug);
      return next;
    });
  }, []);
  const start = React.useCallback(
    (slug: string) => {
      if (touched.current.has(slug)) return;
      if (detail) touched.current.add(slug);
      const maximum = 1;
      setActive((old) => (old.size >= maximum ? old : new Set(old).add(slug)));
    },
    [detail],
  );
  useEffect(() => {
    setActive(new Set());
  }, [layoutKey, reduced]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) setActive(new Set());
    };
    const escape = (e: KeyboardEvent) => {
      if (
        e.key !== "Escape" ||
        e.defaultPrevented ||
        e.isComposing ||
        !active.size ||
        (!detail && document.querySelector(".sheet"))
      )
        return;
      const local = (e.target as HTMLElement)
        ?.closest?.("article")
        ?.querySelector<HTMLElement>("[data-case]")?.dataset.case;
      if (local) {
        if (active.has(local)) {
          touched.current.add(local);
          stop(local);
        }
        return;
      }
      if (!detail) setAuto(false);
      setActive(new Set());
    };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("keydown", escape);
    };
  }, [active, setAuto, detail, stop]);
  return {
    root,
    auto,
    active,
    start,
    stop,
    layoutKey,
    toggle: () => {
      setActive(new Set());
      setAuto(!auto);
    },
    preview: (slug: string) => {
      touched.current.add(slug);
      setActive(new Set([slug]));
    },
    play: (slug: string) => {
      touched.current.add(slug);
      if (active.has(slug)) stop(slug);
      else setActive((old) => new Set(old).add(slug));
    },
    take: (slug: string, commit: boolean) => {
      if (commit) touched.current.add(slug);
      stop(slug);
    },
  };
}

// Each canvas owns its visibility, initial offset and cooldown. A neighboring
// tour starting or finishing must not restart this canvas's timer.
function useStageSchedule(
  slug: string,
  control: ReturnType<typeof useGuides>,
  reduced = false,
) {
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const { auto, start, layoutKey } = control;
  const running = control.active.has(slug);
  useEffect(() => {
    const node = ref.current;
    if (!node || !auto || reduced) return;
    if (running) {
      played.current = true;
      return;
    }
    let timer = 0,
      visible = false;
    const schedule = () => {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      const siblings = node.closest(".collection")?.querySelectorAll(".stage");
      const order = siblings ? Array.from(siblings).indexOf(node) : 0;
      const delay = played.current
        ? 18000 + (order % 3) * 1350
        : 380 + (order % 6) * 295;
      timer = window.setTimeout(() => {
        if (
          visible &&
          !document.hidden &&
          !node.matches(":hover,:focus-within") &&
          !node.closest("[inert]")
        )
          start(slug);
        if (visible && !document.hidden)
          timer = window.setTimeout(schedule, 450);
      }, delay);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible =
          entry.intersectionRatio >= 0.62 ||
          entry.intersectionRect.height >= innerHeight * 0.7;
        schedule();
      },
      { threshold: [0, 0.35, 0.62, 0.85, 1] },
    );
    observer.observe(node);
    node.addEventListener("pointerleave", schedule);
    node.addEventListener("focusout", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      node.removeEventListener("pointerleave", schedule);
      node.removeEventListener("focusout", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [auto, start, slug, reduced, running, layoutKey]);
  return ref;
}
export function GuideButton({
  running,
  zh,
  onClick,
  label,
  compact = false,
  disabled = false,
}: {
  running: boolean;
  zh: boolean;
  onClick: () => void;
  label?: string;
  compact?: boolean;
  disabled?: boolean;
}) {
  const action = running
    ? zh
      ? "停止演示"
      : "Stop demo"
    : zh
      ? "观看演示"
      : "Watch demo";
  return (
    <button
      type="button"
      disabled={disabled}
      className="guide-button"
      aria-pressed={running}
      aria-label={action + (label ? " · " + label : "")}
      onClick={onClick}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        aria-hidden
      >
        {running && compact && (
          <circle
            className="guide-progress"
            cx="10"
            cy="10"
            r="14"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            transform="rotate(-90 10 10)"
          />
        )}
        {running ? (
          <path fill="currentColor" d="M5 5h10v10H5z" />
        ) : (
          <path d="M5 3.5 16 10 5 16.5Z" />
        )}
      </svg>
      {!compact && action}
    </button>
  );
}

function Playback({
  demo,
  preview,
  done,
}: {
  demo: DemoRendererProps;
  preview: React.RefObject<HTMLDivElement | null>;
  done: () => void;
}) {
  const pointer = useRef<HTMLDivElement>(null);
  const callback = useRef(done);
  useEffect(() => {
    callback.current = done;
  });
  useEffect(() => {
    const node = preview.current!;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].intersectionRatio < 0.16) callback.current();
      },
      { threshold: [0.16] },
    );
    observer.observe(node);
    const width = node.clientWidth;
    const resize = new ResizeObserver(() => {
      if (node.clientWidth !== width) callback.current();
    });
    resize.observe(node);
    const cancel = runTour(
      node,
      pointer.current!,
      demo.slug,
      demo.speedScale ?? 1,
      demo.params.scrollDistance ?? 180,
      () => callback.current(),
      demo.sceneId,
    );
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancel();
    };
  }, [demo.slug, demo.sceneId, demo.speedScale, demo.params.scrollDistance]);
  return (
    <div className="guide-layer" aria-hidden inert>
      <div ref={pointer} className="guide-cursor">
        <svg viewBox="0 0 26 32" aria-hidden>
          <path
            d="M2 2 23 18 13 19 8 29Z"
            fill="#131417"
            stroke="white"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
type Props = DemoRendererProps & {
  variant?: "instant" | "linear" | "design";
  control: ReturnType<typeof useGuides>;
  eager?: boolean;
};
type Dock = {
  host: HTMLDivElement;
  home: HTMLDivElement;
  update: (p: Props | null) => void;
};
const docks = new Map<string, Dock>();

// Shared singleton IntersectionObserver pools (avoids 377 separate observers).
type ObsCallback = (isIntersecting: boolean) => void;
const mountCallbacks = new WeakMap<Element, ObsCallback>();
const visibleCallbacks = new WeakMap<Element, ObsCallback>();
let sharedMountObserver: IntersectionObserver | null = null;
let sharedVisibleObserver: IntersectionObserver | null = null;

function getMountObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedMountObserver) {
    sharedMountObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = mountCallbacks.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        }
      },
      { rootMargin: "480px 0px 480px 0px", threshold: 0 },
    );
  }
  return sharedMountObserver;
}

function getVisibleObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedVisibleObserver) {
    sharedVisibleObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = visibleCallbacks.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        }
      },
      { threshold: 0.01 },
    );
  }
  return sharedVisibleObserver;
}

// The portal target never changes. Only its placement moves between the two frames.
export function GuidedStage(props: Props) {
  const { slug, compact, control, eager = false } = props;

  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [borrowed, setBorrowed] = useState<Props | null>(null);
  const [near, setNear] = useState<boolean>(!compact || eager);
  const [inView, setInView] = useState<boolean>(!compact || eager);
  const dock =
    !compact && typeof window !== "undefined" ? docks.get(slug) : undefined;
  const frame = useStageSchedule(
    slug,
    control,
    props.reducedMotion || !!dock || !!borrowed,
  );
  const isPlaying = control.active.has(slug);
  const mounted = !compact || eager || near || !!borrowed || isPlaying;

  useEffect(() => {
    const el = frame.current;
    if (!el || !compact) return;
    const mObs = getMountObserver();
    const vObs = getVisibleObserver();
    if (mObs && !eager) {
      mountCallbacks.set(el, (val) => setNear(val));
      mObs.observe(el);
    }
    if (vObs) {
      visibleCallbacks.set(el, (val) => setInView(val));
      vObs.observe(el);
    }
    return () => {
      if (mObs) {
        mObs.unobserve(el);
        mountCallbacks.delete(el);
      }
      if (vObs) {
        vObs.unobserve(el);
        visibleCallbacks.delete(el);
      }
    };
  }, [compact, eager, frame]);

  React.useLayoutEffect(() => {
    const home = frame.current!;
    if (!compact || !mounted) {
      setHost(null);
      return;
    }
    const node = document.createElement("div");
    node.className = "live-stage";
    home.append(node);
    docks.set(slug, { host: node, home, update: setBorrowed });
    setHost(node);
    return () => {
      docks.delete(slug);
      node.remove();
    };
  }, [slug, compact, mounted, frame]);
  React.useLayoutEffect(() => {
    if (!dock) return;
    dock.host.dispatchEvent(new Event("dock-open"));
    frame.current!.append(dock.host);
    return () => {
      dock.home.append(dock.host);
      dock.update(null);
    };
  }, [dock, frame]);
  React.useLayoutEffect(() => {
    dock?.update(props);
  }, [dock, props]);
  const current = borrowed ?? props;
  const offscreen = compact && !inView && !borrowed && !isPlaying;
  return (
    <div
      ref={frame}
      className="stage"
      data-case={slug}
      data-offscreen={offscreen ? "true" : undefined}
    >
      {compact ? (
        mounted ? (
          host && createPortal(<Live {...current} />, host)
        ) : (
          <div className="stage-skeleton" aria-hidden="true" />
        )
      ) : (
        !dock && <Live {...props} />
      )}
    </div>
  );
}

function Live({ control, variant = "design", ...demo }: Props) {
  const slug = demo.slug;
  const preview = useRef<HTMLDivElement>(null);
  const [owned, setOwned] = useState("live");
  const serial = useRef(0);
  const next = String(serial.current + 1) + variant;
  const surface = useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const parent = surface.current!.parentElement!;
    function adopt() {
      promote();
    }
    parent.addEventListener("dock-open", adopt);
    return () => parent.removeEventListener("dock-open", adopt);
  });
  const playing = control.active.has(slug) && !demo.reducedMotion;
  const dwell = useRef<number | undefined>(undefined);
  function cancelDwell() {
    window.clearTimeout(dwell.current);
    dwell.current = undefined;
    if (preview.current) preview.current.inert = true;
  }
  React.useLayoutEffect(() => cancelDwell, [playing, slug, variant]);
  function promote() {
    window.clearTimeout(dwell.current);
    dwell.current = undefined;
    if (playing && preview.current) {
      // Finish only the preview's synthetic drag, before the real press arrives.
      const region = preview.current.querySelector("[data-tour-drag]");
      if (region) {
        region.removeAttribute("data-tour-drag");
        region.dispatchEvent(
          new PointerEvent("pointercancel", {
            bubbles: true,
            pointerType: "mouse",
            pointerId: 1,
          }),
        );
      }
      serial.current++;
      setOwned(next);
    }
    control.take(slug, true);
  }
  const take = (e: React.SyntheticEvent) => {
    if (!e.nativeEvent.isTrusted) return;
    if (
      (e.type === "focus" || e.type === "keydown") &&
      !preview.current?.contains(e.target as Node)
    ) {
      cancelDwell();
      control.take(slug, true);
    } else promote();
  };
  return (
    <div
      ref={surface}
      className="live-surface"
      onPointerEnter={(e) => {
        if (
          !playing ||
          !preview.current ||
          !e.nativeEvent.isTrusted ||
          dwell.current !== undefined
        )
          return;
        // Pause scripted events while the visible sample accepts the first press.
        preview.current.inert = false;
        dwell.current = window.setTimeout(promote, timing.dwell);
      }}
      onPointerLeave={cancelDwell}
      onDragEnterCapture={(e) => {
        if (playing && e.dataTransfer.types.includes("Files")) take(e);
      }}
      onPointerDownCapture={take}
      onFocusCapture={take}
      onWheelCapture={take}
      onKeyDownCapture={take}
    >
      {[owned, ...(playing ? [next] : [])].map((id) => {
        const touring = id !== owned;
        return (
          <div
            key={id}
            ref={touring ? preview : undefined}
            className={touring ? "guide-preview" : "stage-content"}
            inert={touring}
            aria-hidden={touring || undefined}
          >
            <DemoRenderer
              {...demo}
              reducedMotion={demo.reducedMotion || variant === "instant"}
              replayKey={touring ? 0 : demo.replayKey}
              autoPlayOnce={touring ? false : demo.autoPlayOnce}
            />
          </div>
        );
      })}
      {playing && (
        <Playback
          key={variant}
          demo={demo}
          preview={preview}
          done={() => control.stop(slug)}
        />
      )}
    </div>
  );
}
