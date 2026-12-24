"use client";
import { usePreferences } from "@/lib/preferences";
export function SiteFooter() {
  const { lang } = usePreferences();
  return (
    <footer className="frame mast text-sm">
      <span>Raster Motion</span>
      <button onClick={() => window.scrollTo({ top: 0 })}>
        {lang === "zh" ? "回到顶部" : "Back to top"} ↑
      </button>
    </footer>
  );
}
