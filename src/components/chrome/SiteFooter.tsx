"use client";
import { useEffect, useState } from "react";
import { usePreferences } from "@/lib/preferences";

export function SiteFooter() {
  const { lang, reducedMotion } = usePreferences();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 420 && max > 200);
      setProgress(max > 0 ? Math.max(0, Math.min(1, y / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });

  return (
    <>
      <footer className="frame mast text-sm">
        <span>Raster Motion</span>
        <button onClick={toTop}>
          {lang === "zh" ? "回到顶部" : "Back to top"} ↑
        </button>
      </footer>
      <button
        type="button"
        className={"float-top-btn" + (visible ? " is-visible" : "")}
        aria-label={lang === "zh" ? "回到顶部" : "Back to top"}
        tabIndex={visible ? 0 : -1}
        onClick={toTop}
      >
        <svg viewBox="0 0 44 44" aria-hidden>
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="2.2"
          />
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="var(--accent-swiss)"
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - progress}
            transform="rotate(-90 22 22)"
          />
        </svg>
        <span aria-hidden>↑</span>
      </button>
    </>
  );
}
