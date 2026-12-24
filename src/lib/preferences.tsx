"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type Lang = "en" | "zh";
export type Theme = "paper" | "dark";

interface PreferencesContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  reducedMotion: boolean;
  autoDemo: boolean;
  setAutoDemo: (value: boolean) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const LANG_STORAGE_KEY = "raster-motion-lang";
const THEME_STORAGE_KEY = "raster-motion-theme";

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>("zh");
  const [theme, setThemeState] = useState<Theme>("paper");
  const [autoDemo, setAutoDemo] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      setAutoDemo(localStorage.getItem("raster-auto-demo") !== "off");
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem("raster-auto-demo", autoDemo ? "on" : "off");
      } catch {}
  }, [autoDemo, loaded]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const langHydrated = useRef(false);

  useIsoLayoutEffect(() => {
    let savedLang: string | null = null;
    try {
      savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === "en" || savedLang === "zh") {
        setLangState(savedLang);
      }
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "paper" || savedTheme === "dark") {
        setThemeState(savedTheme);
      }
    } catch {
      // Ignore storage access errors
    }
    if (savedLang !== "en") {
      document.documentElement.removeAttribute("data-lang-pending");
    }
    langHydrated.current = true;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useIsoLayoutEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const applyTitle = () => {
      if (!document.title.includes("Raster Motion")) return;
      const path = window.location.pathname;
      const target = path.startsWith("/topics/markdown")
        ? lang === "zh"
          ? "字与留白 · Markdown — Raster Motion"
          : "Type & Space · Markdown — Raster Motion"
        : path.startsWith("/topics")
          ? lang === "zh"
            ? "专题合集 — Raster Motion"
            : "Deep-Dive Issues — Raster Motion"
          : lang === "zh"
            ? "Raster Motion — 交互动效组件库"
            : "Raster Motion — Interactive Motion Library";
      if (document.title !== target) document.title = target;
    };
    applyTitle();
    const raf = window.requestAnimationFrame(applyTitle);
    const mo = new MutationObserver(applyTitle);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true });
    if (!langHydrated.current) {
      return () => {
        window.cancelAnimationFrame(raf);
        mo.disconnect();
      };
    }
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (stored !== "en" || lang === "en") {
        document.documentElement.removeAttribute("data-lang-pending");
      }
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      document.documentElement.removeAttribute("data-lang-pending");
    }
    return () => {
      window.cancelAnimationFrame(raf);
      mo.disconnect();
    };
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      theme,
      setTheme: setThemeState,
      reducedMotion,
      autoDemo,
      setAutoDemo,
    }),
    [lang, theme, reducedMotion, autoDemo],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
