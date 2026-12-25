"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Section } from "@/lib/motion-registry/edition";
import { usePreferences } from "@/lib/preferences";
import { emitToast } from "@/components/chrome/ToastHost";
const key = "raster-bookmarks-v1";
function useLibraryState() {
  const [origin, setOrigin] = useState("");

  const [query, setQuery] = useState(""),
    [only, setOnly] = useState(false),
    [columns, setColumns] = useState(3);
  const [filter, setFilter] = useState<Section | "all">("all");
  const [saved, set] = useState<string[]>([]),
    [error, fail] = useState(false);
  useEffect(() => {
    let active = true;
    async function read() {
      try {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        if (!Array.isArray(list)) return;
        const legacyKey = "raster-lab-picks-v1";
        const prev = localStorage.getItem(legacyKey);
        const all = new Set<string>(list.filter((v) => typeof v === "string"));
        if (prev) {
          const picks = JSON.parse(prev);
          if (Array.isArray(picks)) {
            const { entries, identity } = await import("@/lib/discover");
            if (!active) return;
            entries.forEach((d) => {
              if (picks.includes(identity(d))) all.add(d.route);
            });
            localStorage.setItem(key, JSON.stringify([...all]));
            localStorage.removeItem(legacyKey);
          }
        }
        if (active) set([...all]);
      } catch {
        if (active) fail(true);
      }
    }
    void read();
    const onStorage = () => {
      void read();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const { lang } = usePreferences();
  const zh = lang === "zh";
  function persist(list: string[]) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      fail(false);
    } catch {
      fail(true);
    }
  }
  function restore(id: string) {
    set((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      persist(next);
      return next;
    });
  }
  function toggle(id: string) {
    const removing = saved.includes(id);
    const list = removing ? saved.filter((x) => x !== id) : [...saved, id];
    set(list);
    persist(list);
    if (removing) {
      emitToast({
        text: zh ? "已移出收藏" : "Removed from saved",
        undoLabel: zh ? "撤销" : "Undo",
        onUndo: () => restore(id),
      });
    } else {
      emitToast({
        text: zh ? "已加入收藏" : "Saved to bookmarks",
        durationMs: 2000,
      });
    }
  }
  return {
    origin,
    setOrigin,

    query,
    setQuery,
    only,
    setOnly,
    columns,
    setColumns,
    filter,
    setFilter,
    saved,
    toggle,
    error,
  };
}
const Context = createContext<ReturnType<typeof useLibraryState> | null>(null);
export const useLibrary = () => useContext(Context)!;
export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const state = useLibraryState();
  const zh = usePreferences().lang === "zh";
  return (
    <Context.Provider value={state}>
      {state.error && (
        <p className="frame" role="alert">
          {zh ? "收藏仅在当前页面有效" : "Bookmarks are temporary"}
        </p>
      )}
      {children}
    </Context.Provider>
  );
}
export function Bookmark({ id, title }: { id: string; title: string }) {
  const { saved, toggle } = useLibrary(),
    on = saved.includes(id),
    zh = usePreferences().lang === "zh";
  return (
    <button
      type="button"
      className="keep-pattern"
      aria-pressed={on}
      onClick={() => toggle(id)}
      aria-label={(zh ? "收藏" : "Save ") + title}
    >
      <svg
        width="16"
        height="18"
        viewBox="0 0 18 22"
        fill={on ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden
      >
        <path d="M3 2H15V19L9 15L3 19Z" />
      </svg>
    </button>
  );
}
