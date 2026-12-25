"use client";
import { galleryCases } from "@/lib/motion-registry";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/lib/preferences";
import { useInspector } from "@/components/detail/Inspector";

const DOGFOOD_ITEMS = [
  { slug: "reading-depth-bar", zh: "阅读深度进度条", en: "Reading Depth" },
  { slug: "theme-sun-moon-morph", zh: "日夜图标变形", en: "Sun/Moon Morph" },
  { slug: "copy-code-morph", zh: "复制对勾绘制", en: "Copy Check Morph" },
  { slug: "search-shortcut-bar", zh: "快捷键搜索聚焦", en: "/ Search Focus" },
  { slug: "toast-stack", zh: "可撤销通知栈", en: "Undo Toast Stack" },
  { slug: "bookmark-fly-in", zh: "收藏弹性反馈", en: "Bookmark Pop" },
  { slug: "faq-plus-morph", zh: "平滑抽屉展开", en: "Accordion Drawer" },
] as const;

export function SiteHeader() {
  const path = usePathname();
  const lab = path.startsWith("/lab");
  const { lang, setLang, theme, setTheme } = usePreferences();
  const inspect = useInspector();
  const zh = lang === "zh",
    light = theme === "paper";
  const [about, setAbout] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollable(max > 120);
      setProgress(max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0);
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
  }, [path]);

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
            <svg
              viewBox="0 0 24 24"
              className={"theme-glyph" + (light ? " is-light" : " is-dark")}
            >
              <path
                className="theme-moon"
                d="M20.7 14.5A9.2 9.2 0 0 1 9.5 3.3a9.1 9.1 0 1 0 11.2 11.2Z"
              />
              <g className="theme-sun">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
              </g>
            </svg>
          </button>
        </div>
      </div>
      <div
        id="intro"
        className="intro-collapse"
        data-open={about}
        inert={!about ? true : undefined}
      >
        <div className="intro-collapse-inner">
          <div className="frame intro">
            <p>
              {zh
                ? "这里收集可以亲手试的网页动效。直接操作画面，点标题查看使用建议、复制代码或 AI 提示词。"
                : "A collection of interactive motion studies. Try each preview, then open its title to see usage notes and copy the code or AI prompt."}
            </p>
            <div className="dogfood-bar">
              <small>
                {zh
                  ? "本站正在实景复用以下库内动效（点击查看源码）："
                  : "Dogfooded live on this site (click to inspect):"}
              </small>
              <div className="dogfood-chips">
                {DOGFOOD_ITEMS.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={(e) => {
                      const host = e.currentTarget;
                      setAbout(false);
                      inspect(item.slug, host);
                    }}
                  >
                    {zh ? item.zh : item.en} ↗
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {scrollable && (
        <i
          className="site-depth-bar"
          style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          aria-hidden
        />
      )}
    </header>
  );
}
