"use client";
import { placement, timing } from "@/lib/motion-timing";
import React, {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { usePreferences } from "@/lib/preferences";
import "./inspector.css";
import { getMotionBySlug } from "@/lib/motion-registry";

let inspectorPromise: Promise<typeof import("./MotionDetailView")> | undefined;
export function preloadInspector() {
  return (inspectorPromise ??= import("./MotionDetailView"));
}

const MotionDetailView = dynamic(
  () => preloadInspector().then((m) => m.MotionDetailView),
  { ssr: false },
);
type Entry = {
  code: boolean;
  original: string;
  slug: string;
  trigger: HTMLElement;
  order: string[];
};
const Inspector = createContext<
  (slug: string, trigger: HTMLElement, mode?: "code") => void
>(() => {});
export const useInspector = () => useContext(Inspector);
export function InspectorProvider({ children }: { children: React.ReactNode }) {
  const [entry, set] = useState<Entry | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLElement | null>(null);
  const inspect = React.useCallback(
    (slug: string, trigger: HTMLElement, mode?: "code") => {
      last.current = trigger;
      const list = trigger
        .closest("main")
        ?.querySelectorAll<HTMLAnchorElement>(
          'a[aria-haspopup="dialog"][href^="/motion/"]',
        );
      const order = Array.from(list ?? [], (a) => a.pathname.split("/").pop()!);
      const original = location.href;
      const code = mode === "code";
      history.pushState(
        { rmSheet: true },
        "",
        "#case-" + slug + (code ? "/code" : ""),
      );
      set({
        slug,
        trigger,
        code,
        original,
        order: order.includes(slug) ? order : [slug],
      });
    },
    [],
  );
  React.useEffect(() => {
    function restore() {
      const m = location.hash.match(/^#case-([a-z0-9-]+)(\/code)?$/);
      if (!m || !getMotionBySlug(m[1])) {
        set(null);
        return;
      }
      const links = Array.from(
        document.querySelectorAll<HTMLAnchorElement>(
          'a[aria-haspopup="dialog"][href^="/motion/"]',
        ),
      );
      const slug = m[1],
        order = links.map((a) => a.pathname.split("/").pop()!);
      const trigger =
        links.find((a) => a.pathname.endsWith("/" + slug)) ||
        document.querySelector<HTMLElement>(".brand") ||
        document.body;
      last.current = trigger;
      set({
        slug,
        code: !!m[2],
        trigger,
        order: order.includes(slug) ? order : [slug],
        original: location.href.split("#")[0],
      });
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  useLayoutEffect(() => {
    if (entry || !last.current) return;
    const el = last.current.isConnected
      ? last.current
      : page.current?.querySelector<HTMLElement>(".find-pattern input");
    el?.focus({ preventScroll: true });
    last.current = null;
  }, [entry]);
  return (
    <Inspector.Provider value={inspect}>
      <div ref={page} inert={!!entry}>
        {children}
      </div>
      {entry && (
        <Sheet
          key={entry.slug}
          entry={entry}
          dismiss={() => {
            if (history.state?.rmSheet) history.back();
            else history.replaceState(null, "", entry.original);
            set(null);
          }}
        />
      )}
    </Inspector.Provider>
  );
}
function Sheet({ entry, dismiss }: { entry: Entry; dismiss: () => void }) {
  const [slug, select] = useState(entry.slug);
  const [format, setFormat] = useState<"code" | "prompt" | "css">("code");
  const [expanded, expand] = useState(entry.code);
  function sync(next: string, open: boolean, mode = format) {
    history.replaceState(
      { rmSheet: !!history.state?.rmSheet },
      "",
      "#case-" + next + (open && mode === "code" ? "/code" : ""),
    );
  }
  function navigate(next: string) {
    sync(next, expanded);
    select(next);
  }
  const root = useRef<HTMLDivElement>(null);
  const opening = useRef<Animation | null>(null);
  const closing = useRef(false);
  const closeRef = useRef<() => void>(() => {});
  const { reducedMotion } = usePreferences();
  useLayoutEffect(() => {
    const html = document.documentElement;
    const oldOverflow = html.style.overflow;
    const oldPaddingRight = html.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      html.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      html.style.overflow = oldOverflow;
      html.style.paddingRight = oldPaddingRight;
    };
  }, []);
  useLayoutEffect(() => {
    const box = root.current!;
    box.scrollTop = 0;
    box
      .querySelector<HTMLElement>(".sheet-close")
      ?.focus({ preventScroll: true });
    if (reducedMotion) return;
    const runOpenAnim = (stage: HTMLElement) => {
      const origin = entry.trigger
        .closest("article")
        ?.querySelector(".stage")
        ?.getBoundingClientRect();
      const target = stage.getBoundingClientRect();
      const expand =
        slug === entry.slug &&
        origin &&
        origin.bottom > 0 &&
        origin.top < innerHeight;
      const shared = expand && origin.width && target.width && target.height;
      const animation = stage.animate(
        [
          {
            transform: shared ? placement(origin, target) : "translateY(8px)",
            opacity: shared ? 1 : 0,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: shared ? timing.enter : 190, easing: timing.settle },
      );
      opening.current = animation;
    };

    const immediateStage = box.querySelector<HTMLElement>(".stage");
    if (immediateStage) {
      runOpenAnim(immediateStage);
      return () => {
        opening.current?.cancel();
        opening.current = null;
      };
    }

    // MotionDetailView is lazy-loaded via next/dynamic on first open.
    const mo = new MutationObserver(() => {
      const stage = box.querySelector<HTMLElement>(".stage");
      if (stage) {
        mo.disconnect();
        runOpenAnim(stage);
      }
    });
    mo.observe(box, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      opening.current?.cancel();
      opening.current = null;
    };
  }, [slug, entry, reducedMotion]);
  React.useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeRef.current();
      }
      if (e.key !== "Tab") return;
      const stops = Array.from(
        root.current!.querySelectorAll<HTMLElement>(
          "a[href],button,input,textarea,[tabindex]",
        ),
      ).filter(
        (n) =>
          n.tabIndex >= 0 &&
          !n.matches(":disabled") &&
          !n.closest("[inert],[hidden]") &&
          n.getClientRects().length,
      );
      const first = stops[0],
        last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  function close() {
    if (closing.current) return;
    closing.current = true;
    if (reducedMotion) return dismiss();
    const box = root.current!;
    const original = entry.trigger
      .closest("article")
      ?.querySelector(".stage")
      ?.getBoundingClientRect();
    const stage = box.querySelector<HTMLElement>(".stage");
    const progress = opening.current?.effect?.getComputedTiming().progress ?? 1;
    let duration = 160;
    if (
      original?.width &&
      stage &&
      slug === entry.slug &&
      original.bottom > 0 &&
      original.top < innerHeight
    ) {
      const live = stage.getBoundingClientRect();
      const opacity = getComputedStyle(stage).opacity;
      opening.current?.cancel();
      const base = stage.getBoundingClientRect();
      if (
        base.height &&
        base.width &&
        live.bottom > 0 &&
        live.top < innerHeight
      ) {
        duration = Math.max(90, Math.round(timing.exit * progress));
        stage.animate(
          [
            { transform: placement(live, base), opacity },
            { transform: placement(original, base), opacity: 1 },
          ],
          { duration, easing: timing.leave, fill: "forwards" },
        );
      }
    }
    const a = box.parentElement!.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration,
      fill: "forwards",
    });
    a.finished.then(dismiss, dismiss);
  }
  closeRef.current = close;
  return (
    <div
      className="sheet-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="motion-title"
        ref={root}
      >
        <MotionDetailView
          key={slug}
          slug={slug}
          panel={{
            close,
            select: navigate,
            order: entry.order,
            format,
            setFormat: (value) => {
              setFormat(value);
              expand(true);
              sync(slug, true, value);
            },
            expand: expanded,
            onExpand: (value) => {
              expand(value);
              sync(slug, value);
            },
          }}
        />
      </div>
    </div>
  );
}
