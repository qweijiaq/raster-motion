"use client";

import { TopicMatches, topicMatches } from "./TopicMatches";
import { rank } from "@/lib/discover";
import { RasterMark } from "./RasterMark";
import { MotionGrid } from "./MotionGrid";
import { memo, useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { editorialOrder } from "@/lib/motion-registry/featured";
import {
  galleryCases,
  archiveCases,
  MOTION_CASES,
  type MotionCase,
} from "@/lib/motion-registry";
import {
  sectionKeys,
  sections,
  inSection,
  keywords,
  type Section,
} from "@/lib/motion-registry/edition";
import { Bookmark, useLibrary } from "./Library";
import { preloadInspector, useInspector } from "../detail/Inspector";
import Link from "next/link";
import {
  categories,
  categoryKeys,
  type MotionCategory,
} from "@/lib/motion-registry";
import { getDefaultParams } from "@/lib/url-state";
import { studyScene } from "@/lib/study-scene";
import { usePreferences } from "@/lib/preferences";
import {
  GuideButton,
  GuidedStage,
  useGuides,
} from "@/components/demos/GuidedStage";
import { TabLine } from "@/components/ui/TabLine";
import { issues } from "@/app/topics/issues";

const PAGE_SIZE = 36;

const GalleryCard = memo(function GalleryCard({
  item,
  eager,
  guides,
  lang,
  theme,
  reducedMotion,
  zh,
  inspect,
}: {
  item: MotionCase;
  eager: boolean;
  guides: ReturnType<typeof useGuides>;
  lang: "en" | "zh";
  theme: "paper" | "dark";
  reducedMotion: boolean;
  zh: boolean;
  inspect: (slug: string, trigger: HTMLElement, mode?: "code") => void;
}) {
  return (
    <article id={"show-" + item.slug}>
      <GuidedStage
        control={guides}
        slug={item.slug}
        lang={lang}
        sceneId={studyScene(item, theme)}
        params={getDefaultParams(item)}
        reducedMotion={reducedMotion}
        compact
        eager={eager}
      />
      <div className="case-info">
        <Link
          aria-haspopup="dialog"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              inspect(item.slug, e.currentTarget);
            }
          }}
          prefetch={false}
          className="caption"
          href={"/motion/" + item.slug}
        >
          <div>
            <h2>{item.title[lang]}</h2>
            <p>{item.homeTriggerHint[lang]}</p>
          </div>
        </Link>
        <button
          className="open-code"
          aria-label={(zh ? "查看代码 · " : "Code · ") + item.title[lang]}
          aria-haspopup="dialog"
          onClick={(e) => inspect(item.slug, e.currentTarget, "code")}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M7 5l-5 5 5 5m6-10 5 5-5 5" />
          </svg>
        </button>
        <Bookmark id={item.slug} title={item.title[lang]} />
        <GuideButton
          compact
          disabled={reducedMotion}
          label={item.title[lang]}
          zh={zh}
          running={guides.active.has(item.slug)}
          onClick={() => guides.play(item.slug)}
        />
      </div>
    </article>
  );
});

// The full collection keeps the original browsing order and saved anchors.
const completeList = [
  ...editorialOrder.map((slug) => MOTION_CASES.find((m) => m.slug === slug)!),
  ...MOTION_CASES.filter((m) => !editorialOrder.includes(m.slug)),
];
export function HomeGallery({ complete = false }: { complete?: boolean }) {
  const [category, setCategory] = useState<MotionCategory | "all">("all");
  useEffect(() => {
    if (complete) return;
    function reveal() {
      const slug = window.location.hash.slice(6);
      if (
        window.location.hash.startsWith("#show-") &&
        archiveCases.some((m) => m.slug === slug)
      )
        window.location.replace("/collection#show-" + slug);
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [complete]);
  const { lang, reducedMotion, theme } = usePreferences();
  const zh = lang === "zh";
  const inspect = useInspector();
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))
      )
        return;
      if (document.querySelector(".sheet-close")) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const {
    filter,
    setFilter,
    query,
    setQuery,
    only,
    setOnly,
    saved,
    columns,
    setColumns,
  } = useLibrary();
  const animSaved = Math.round(useAnimatedNumber(saved.length, 240));
  const searching = !!query.trim();
  useEffect(() => {
    void preloadInspector();
  }, []);
  const candidates = (
    complete || only || searching ? completeList : galleryCases
  ).filter(
    (c) =>
      (!only || saved.includes(c.slug)) &&
      (complete
        ? category === "all" || category === c.category
        : filter === "all" || inSection(c.slug, filter)),
  );
  const cases = rank(candidates, query, (c) => c);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const moreRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [category, filter, only, query, complete]);
  const hasMore = !complete && limit < cases.length;
  useEffect(() => {
    if (!hasMore) return;
    const el = moreRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLimit((n) => Math.min(cases.length, n + PAGE_SIZE));
        }
      },
      { rootMargin: "600px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, cases.length]);
  const visibleCases = complete ? cases : cases.slice(0, limit);
  const includeTopics =
    searching && !only && (complete ? category === "all" : filter === "all");
  const compactHead =
    searching || only || (complete ? category !== "all" : filter !== "all");
  const guides = useGuides(
    reducedMotion,
    [columns, lang, ...cases.map((c) => c.slug)].join("-"),
  );
  const reset = () => {
    setCategory("all");
    setFilter("all");
    setOnly(false);
    setQuery("");
  };
  return (
    <main
      ref={guides.root}
      className={
        "frame archive" +
        (compactHead ? " compact-head" : "") +
        (complete ? " full-collection" : "")
      }
    >
      <div className="library-head">
        <div className="poster">
          <h1 aria-label={complete ? undefined : "Raster Motion"}>
            {complete ? (
              zh ? (
                "完整目录"
              ) : (
                "Full collection"
              )
            ) : (
              <RasterMark reduced={reducedMotion} />
            )}
          </h1>
        </div>
        <div className="discovery">
          <span className="sr-only" aria-live="polite">
            {cases.length} {zh ? "项" : "results"}
          </span>
          <div className="find-pattern">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden
            >
              <circle cx="8" cy="8" r="6" />
              <path d="m13 13 5 5" />
            </svg>
            <input
              ref={searchRef}
              value={query}
              aria-label={zh ? "搜索组件" : "Search library"}
              placeholder={zh ? "搜组件、动效或专题" : "Search library"}
              onChange={(e) => {
                setQuery(e.target.value);
                if (scrollY > 100)
                  window.scrollTo({ top: 0, behavior: "instant" });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  const a =
                    guides.root.current?.querySelector<HTMLAnchorElement>(
                      ".topic-results a,.collection .caption",
                    );
                  a?.click();
                }
                if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                  e.stopPropagation();
                  setQuery("");
                }
              }}
            />
            {query ? (
              <button
                aria-label={zh ? "清空搜索" : "Clear search"}
                onClick={(e) => {
                  e.currentTarget.parentElement
                    ?.querySelector("input")
                    ?.focus();
                  setQuery("");
                }}
              >
                ×
              </button>
            ) : (
              <kbd className="search-kbd" aria-hidden>
                /
              </kbd>
            )}
          </div>
          <button
            className="saved-toggle"
            aria-pressed={only}
            onClick={() => {
              if (!only) {
                setCategory("all");
                setFilter("all");
              }
              setOnly(!only);
            }}
          >
            {zh ? "收藏" : "Saved"}{" "}
            <span className="tabular-nums">{animSaved}</span>
          </button>
          <button
            className="surprise"
            disabled={!cases.length}
            onClick={(e) =>
              inspect(
                cases[Math.floor(Math.random() * cases.length)].slug,
                e.currentTarget,
              )
            }
            aria-haspopup="dialog"
          >
            {zh ? "随机" : "Shuffle"} ↗
          </button>
        </div>
      </div>
      {!complete && !compactHead && (
        <nav
          className="topic-strip"
          aria-label={zh ? `${issues.length} 个专题` : `${issues.length} issues`}
        >
          {issues.map((issue) => (
            <Link
              key={issue.slug}
              href={"/topics/" + issue.slug}
              prefetch={false}
            >
              <span className="topic-strip-no">{issue.no}</span>
              <span className="topic-strip-title">
                {zh ? issue.name : issue.en}
              </span>
            </Link>
          ))}
        </nav>
      )}
      <div className="catalog">
        {complete ? (
          <TabLine<MotionCategory | "all">
            ariaLabel={zh ? "分类" : "Categories"}
            value={category}
            onChange={(v) => {
              setCategory(v);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            options={[
              { value: "all", label: zh ? "全部" : "All" },
              ...categoryKeys.map((value) => ({
                value,
                label: categories[value][lang],
              })),
            ]}
          />
        ) : (
          <TabLine<Section | "all">
            ariaLabel={zh ? "分类" : "Categories"}
            value={filter}
            onChange={(v) => {
              setFilter(v);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            options={[
              {
                value: "all",
                label:
                  searching || only
                    ? zh
                      ? "全部"
                      : "All"
                    : zh
                      ? "精选"
                      : "Selected",
              },
              ...sectionKeys.map((value) => ({
                value,
                label: sections[value][lang],
              })),
            ]}
          />
        )}
        <div className="library-tools">
          <button
            disabled={reducedMotion}
            className="tour-switch"
            aria-pressed={guides.auto && !reducedMotion}
            onClick={guides.toggle}
          >
            <svg
              width="16"
              height="18"
              viewBox="0 0 20 20"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
            >
              <path d="M2 2 17 9 10 11 7 18Z" />
            </svg>
            {zh ? "自动演示" : "Auto demo"}
            <span aria-hidden />
          </button>
          <div className="density">
            {[4, 3, 2].map((n) => (
              <button
                key={n}
                aria-pressed={columns === n}
                aria-label={zh ? n + " 列" : n + " columns"}
                onClick={() => setColumns(n)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 18 18"
                  fill="currentColor"
                >
                  {Array.from({ length: n * n }, (_, i) => (
                    <rect
                      key={i}
                      x={1 + ((i % n) * 18) / n}
                      y={1 + (Math.floor(i / n) * 18) / n}
                      width={18 / n - 2}
                      height={18 / n - 2}
                      rx=".65"
                    />
                  ))}
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
      {includeTopics && <TopicMatches query={query} zh={zh} />}
      {searching && cases.length > 0 && (
        <p className="found-count">
          {zh ? "组件" : "Components"}　{cases.length}
        </p>
      )}
      {!cases.length && !(includeTopics && topicMatches(query).length) && (
        <div className="no-patterns" role="status">
          {only && !saved.length
            ? zh
              ? "点组件下方的书签，就能在这里找到它。"
              : "Use a bookmark below a component to save it here."
            : zh
              ? "没有匹配的组件"
              : "No matching components"}
          <button onClick={reset}>{zh ? "查看全部" : "View all"}</button>
        </div>
      )}
      <MotionGrid
        layout={guides.layoutKey}
        reduced={reducedMotion}
        searching={!!query.trim()}
        className={
          "collection" +
          (columns === 2 ? " wide" : columns === 4 ? " dense" : "")
        }
      >
        {visibleCases.map((item, idx) => (
          <GalleryCard
            key={item.slug}
            item={item}
            eager={complete || idx < 12}
            guides={guides}
            lang={lang}
            theme={theme}
            reducedMotion={reducedMotion}
            zh={zh}
            inspect={inspect}
          />
        ))}
      </MotionGrid>
      {hasMore && (
        <div ref={moreRef} className="load-more-sentinel">
          <button
            type="button"
            className="load-more-btn"
            onClick={() => setLimit((n) => Math.min(cases.length, n + PAGE_SIZE))}
          >
            {zh
              ? `继续加载（${visibleCases.length} / ${cases.length}）`
              : `Load more (${visibleCases.length} / ${cases.length})`}
          </button>
        </div>
      )}
      <div className="more-studies">
        <Link
          prefetch={false}
          href={complete ? "/" : "/collection"}
          onClick={reset}
        >
          {complete
            ? zh
              ? "返回动效库"
              : "Back to library"
            : zh
              ? "完整目录 · " + MOTION_CASES.length
              : "Full collection · " + MOTION_CASES.length}{" "}
          ↗
        </Link>
      </div>
    </main>
  );
}
