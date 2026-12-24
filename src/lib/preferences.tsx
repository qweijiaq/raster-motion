"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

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

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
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

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    if (document.title.includes("Raster Motion")) {
      const path = window.location.pathname;
      if (path.startsWith("/topics/markdown")) {
        document.title =
          lang === "zh"
            ? "字与留白 · Markdown — Raster Motion"
            : "Type & Space · Markdown — Raster Motion";
      } else if (path.startsWith("/topics")) {
        document.title =
          lang === "zh"
            ? "专题合集 — Raster Motion"
            : "Deep-Dive Issues — Raster Motion";
      } else {
        document.title =
          lang === "zh"
            ? "Raster Motion — 交互动效组件库"
            : "Raster Motion — Interactive Motion Library";
      }
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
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
