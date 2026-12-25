"use client";
import { useInspector } from "@/components/detail/Inspector";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePreferences } from "@/lib/preferences";

import { entries, sorted, rank } from "@/lib/discover";
import { useLibrary } from "@/components/home/Library";
import { TopicMatches } from "@/components/home/TopicMatches";

import "./index.css";

import {
  categories,
  categoryKeys,
  type MotionCategory,
} from "@/lib/motion-registry/types";

export default function Index() {
  const inspect = useInspector();
  const zh = usePreferences().lang === "zh";
  const [kind, K] = useState(""),
    [view, V] = useState(""),
    [query, Q] = useState("");
  const { saved, toggle } = useLibrary();
  useEffect(() => {
    const id = location.hash.slice(1);
    if (entries.some((d) => d.id === id)) Q(id);
  }, []);
  const rows = rank(
    sorted.filter(
      (d) =>
        (!kind || d.kind === kind) &&
        (!view ||
          (view === "archive"
            ? d.archived
            : view === "saved"
              ? saved.includes(d.route)
              : d.state === view)),
    ),
    query,
    (d) => d.motion,
  );
  function reset() {
    K("");
    V("");
    Q("");
  }
  const tabs = (
    label: string,
    options: string[][],
    value: string,
    set: (s: string) => void,
  ) => (
    <div role="group" aria-label={label}>
      {options.map(([val, title]) => (
        <button key={val} aria-pressed={value === val} onClick={() => set(val)}>
          {title}
        </button>
      ))}
    </div>
  );
  return (
    <main className="frame inventory">
      <h1>
        {zh ? "交互索引" : "Interaction index"} <sup>{entries.length}</sup>
      </h1>
      <p>
        <Link href="/collection" prefetch={false}>
          {zh ? "浏览完整目录 ↗" : "Browse all demos ↗"}
        </Link>
        　
        {zh
          ? "存档保留原有演示和代码。"
          : "Archived demos still include source code."}
      </p>
      <nav
        className="lab-redesign-strip"
        aria-label={zh ? "真实项目 A/B 改版实验" : "Project redesign labs"}
      >
        <small>{zh ? "项目改版 A/B 实验：" : "A/B Redesigns:"}</small>
        {[
          ["reading-notes", "书架筛选", "Shelf"],
          ["knowledge-graph", "引文核对", "Citations"],
          ["folio", "目录跳转", "Contents"],
          ["moyu-desk", "摸鱼浮窗", "Stealth"],
          ["english-penpal", "笔友润色", "Polish"],
          ["denghuo", "灯火抽书", "Lamp shelf"],
        ].map(([slug, labelZh, labelEn]) => (
          <Link key={slug} href={"/lab/" + slug} prefetch={false}>
            {zh ? labelZh : labelEn} ↗
          </Link>
        ))}
      </nav>
      <section className="chooser">
        {tabs(
          "类型",
          [
            ["", zh ? "全部" : "All"],
            ...categoryKeys.map((k) => [k, categories[k][zh ? "zh" : "en"]]),
          ],
          kind,
          K,
        )}
        <label>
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
            aria-label={zh ? "搜索交互" : "Search interactions"}
            placeholder={zh ? "搜索组件、操作或编号" : "Search component or ID"}
            value={query}
            onChange={(e) => Q(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && !e.nativeEvent.isComposing) Q("");
            }}
          />
          {query && (
            <button
              aria-label="清空"
              onClick={(e) => {
                e.currentTarget.parentElement?.querySelector("input")?.focus();
                Q("");
              }}
            >
              ×
            </button>
          )}
        </label>

        {tabs(
          "进度",
          [
            ["", (zh ? "全部 " : "All ") + entries.length],
            ["已演示", zh ? "项目改版" : "Redesigns"],
            ["archive", zh ? "存档" : "Archive"],

            ["saved", (zh ? "收藏 " : "Saved ") + saved.length],
          ],
          view,
          V,
        )}
      </section>
      {!view && !kind && <TopicMatches query={query} zh={zh} />}
      <div className="tally">
        <span role="status">
          {rows.length} {zh ? "个组件" : "components"}
        </span>
        {(kind || view || query) && (
          <button onClick={reset}>{zh ? "重置筛选" : "Reset"}</button>
        )}
      </div>
      <ol>
        {rows.map((d) => {
          const id = d.route,
            marked = saved.includes(id);
          return (
            <li key={id}>
              <small>
                {d.id}　{categories[d.kind as MotionCategory][zh ? "zh" : "en"]}
              </small>
              <div>
                <h2>{d.motion.title[zh ? "zh" : "en"]}</h2>
              </div>
              <p>{d.motion.homeTriggerHint[zh ? "zh" : "en"]}</p>
              <div className="decision">
                {d.state === "已演示" ? (
                  <Link href={"/lab/" + d.slug}>
                    {zh ? "项目改版 ↗" : "Redesign ↗"}
                  </Link>
                ) : null}
                <Link
                  prefetch={false}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      inspect(d.route, e.currentTarget);
                    }
                  }}
                  href={"/motion/" + d.route}
                >
                  {zh ? "查看" : "View"}
                </Link>
                <button
                  aria-label={
                    (zh ? "收藏" : "Save ") + d.motion.title[zh ? "zh" : "en"]
                  }
                  aria-pressed={marked}
                  onClick={() => toggle(id)}
                >
                  <svg
                    width="17"
                    height="20"
                    viewBox="0 0 18 22"
                    fill={marked ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden
                  >
                    <path d="M3 2H15V19L9 15L3 19Z" />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      {!rows.length && (
        <p>
          {zh
            ? "没有匹配的组件，试试其他关键词。"
            : "No matching components. Try another keyword."}
        </p>
      )}
    </main>
  );
}
