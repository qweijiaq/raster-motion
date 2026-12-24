"use client";
import { galleryCases } from "@/lib/motion-registry";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useRef, useState } from "react";
import { usePreferences } from "@/lib/preferences";

export function SiteHeader() {
  const path = usePathname();
  const lab = path.startsWith("/lab");
  const { lang, setLang, theme, setTheme } = usePreferences();
  const zh = lang === "zh",
    light = theme === "paper";
  const [about, setAbout] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site"
      onKeyDown={(e) => {
        if (about && e.key === "Escape") {
          setAbout(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="frame mast">
        <Link href="/" className="brand" onClick={() => setAbout(false)}>
          <svg aria-hidden viewBox="0 0 42 30" width="42">
            {[0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                rx="5"
                ry="15"
                transform={`translate(${9 + 8 * i} 15) rotate(22)`}
                fill="currentColor"
                stroke="var(--bg-canvas)"
                strokeWidth="1.2"
              />
            ))}
          </svg>
          {path === "/"
            ? zh
              ? "动效组件库"
              : "Motion Library"
            : "Raster Motion"}
          {path === "/" && (
            <sup
              style={{
                color: "var(--ink-secondary)",
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: 0,
              }}
            >
              {galleryCases.length}
            </sup>
          )}
        </Link>
        <div className="tools">
          <Link
            className="lab-link"
            href="/topics"
            aria-current={path.startsWith("/topics") ? "page" : undefined}
          >
            {zh ? "专题" : "Topics"}
          </Link>
          <Link className="lab-link" href={lab ? "/" : "/lab"}>
            {lab ? (zh ? "动效库" : "Gallery") : zh ? "索引" : "Index"}
          </Link>
          <button
            aria-controls="intro"
            aria-expanded={about}
            ref={trigger}
            onClick={() => setAbout(!about)}
          >
            {zh ? "关于" : "About"}
          </button>
          <button
            onClick={() => setLang(zh ? "en" : "zh")}
            aria-label={zh ? "English" : "中文"}
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9.5" />
              <ellipse cx="12" cy="12" rx="4" ry="9.5" />
              <path d="M3 12h18" />
            </svg>
            {zh ? "EN" : "中文"}
          </button>
          <button
            aria-label={
              light
                ? zh
                  ? "深色模式"
                  : "Dark mode"
                : zh
                  ? "浅色模式"
                  : "Light mode"
            }
            onClick={(e) => {
              const apply = () => setTheme(light ? "dark" : "paper");
              if (
                !document.startViewTransition ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return apply();
              const { clientX: x, clientY: y } = e;
              const radius = Math.hypot(
                Math.max(x, innerWidth - x),
                Math.max(y, innerHeight - y),
              );
              const transition = document.startViewTransition(() =>
                flushSync(apply),
              );
              transition.ready
                .then(() =>
                  document.documentElement.animate(
                    {
                      clipPath: [
                        "circle(0px at " + x + "px " + y + "px)",
                        "circle(" + radius + "px at " + x + "px " + y + "px)",
                      ],
                    },
                    {
                      duration: 420,
                      easing: "cubic-bezier(.22,.75,.25,1)",
                      pseudoElement: "::view-transition-new(root)",
                    },
                  ),
                )
                .catch(() => {});
            }}
          >
            <svg viewBox="0 0 24 24">
              {light ? (
                <path d="M20.7 14.5A9.2 9.2 0 0 1 9.5 3.3a9.1 9.1 0 1 0 11.2 11.2Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      <div id="intro" className="frame intro" hidden={!about}>
        {zh
          ? "这里收集可以亲手试的网页动效。直接操作画面，点标题查看使用建议、复制代码或 AI 提示词。"
          : "A collection of interactive motion studies. Try each preview, then open its title to see usage notes and copy the code or AI prompt."}
      </div>
    </header>
  );
}
