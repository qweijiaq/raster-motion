"use client";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { usePreferences } from "@/lib/preferences";
import Link from "next/link";
import { TabLine } from "@/components/ui/TabLine";

import { issues, recipes } from "./issues";
import { CopySource } from "./Controls";
import Photography from "./Photography";
import Music from "./Music";
import Anatomy from "./Anatomy";
import Report from "./Report";
import { Score } from "./Score";
import Booking from "./Booking";
const views: Record<
  string,
  React.ComponentType<{
    lesson?: number;
    autoDemo?: boolean;
    reducedMotion?: boolean;
  }>
> = {
  photography: Photography,
  music: Music,
  anatomy: Anatomy,
  data: Report,
  forms: Booking,
};
export default function Workbench({
  slug,
  files,
}: {
  slug: string;
  files: { name: string; source: string }[];
}) {
  const { lang, autoDemo, reducedMotion } = usePreferences();
  const cn = lang === "zh",
    playback = { autoDemo, reducedMotion };
  const rail = useRef<HTMLDivElement>(null);
  const item = issues.find((i) => i.slug === slug)!,
    next = issues[Number(item.no) % issues.length];
  const [mode, change] = useState("view"),
    [part, pick] = useState(0),
    [file, show] = useState(0);
  const [code, reveal] = useState(false),
    [attempt, reset] = useState(0);
  const View = views[slug],
    parts = recipes[slug];
  const [title, action, why, begin, end, target] = parts[part];
  const fileData = files.find((f) => f.name === target) ?? files[0];
  const from = fileData.source.indexOf(begin),
    inclusive = end.startsWith("+"),
    marker = inclusive ? end.slice(1) : end,
    to = from >= 0 ? fileData.source.indexOf(marker, from + begin.length) : -1;
  const snippetLines =
    from >= 0 && to >= 0
      ? fileData.source
          .slice(
            fileData.source.lastIndexOf("\n", from) + 1,
            to + (inclusive ? marker.length : 0),
          )
          .trimEnd()
          .split("\n")
      : [
          `// Snippet marker not found for "${title}" in ${fileData.name}.`,
          `// Open the full file tab to inspect the current implementation.`,
        ];
  const indent = Math.min(
    ...snippetLines
      .filter((line) => line.trim())
      .map((line) => line.search(/\S/)),
  );
  const score = parts.findIndex((p) => p[5] === "Score.tsx");
  const prelude =
    target === "Score.tsx" && from >= 0 && to >= 0
      ? fileData.source.slice(
          fileData.source.indexOf("type Cue"),
          fileData.source.indexOf("function develop"),
        )
      : "";
  const snippet =
    prelude + snippetLines.map((line) => line.slice(indent)).join("\n");
  useLayoutEffect(() => {
    const el = rail.current,
      a = el?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (el && a && el.scrollWidth > el.clientWidth)
      el.scrollLeft +=
        a.getBoundingClientRect().left -
        el.getBoundingClientRect().left -
        (el.clientWidth - a.offsetWidth) / 2;
  }, [mode, part]);
  useEffect(() => {
    function read() {
      const m = location.hash.match(/^#study-(\d+)$/);
      if (m && parts[Number(m[1]) - 1]) {
        pick(Number(m[1]) - 1);
        reveal(false);
        change("study");
      }
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [parts]);
  function link(hash: string) {
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search + hash,
    );
  }
  function switchMode(value: string, index = part) {
    pick(index);
    link(value === "study" ? "#study-" + (index + 1) : "");
    document
      .querySelectorAll<HTMLAudioElement>(".feature audio")
      .forEach((a) => a.pause());
    change(value);
  }

  return (
    <main className="frame series feature">
      <div className="edition-bar">
        <Link href="/topics">← {cn ? "专题" : "Topics"}</Link>
        <TabLine
          value={mode}
          ariaLabel={cn ? "专题视图" : "Topic view"}
          onChange={switchMode}
          options={[
            { value: "view", label: cn ? "体验" : "Try" },
            { value: "study", label: cn ? "拆解" : "Studies" },
            { value: "source", label: cn ? "源码" : "Code" },
          ]}
          size="md"
        />
        <Link
          aria-label={cn ? "下一个专题 " + next.name : "Next topic " + next.en}
          href={"/topics/" + next.slug}
          prefetch={false}
        >
          <span>{cn ? next.name : next.en} </span>→
        </Link>
      </div>
      <div className="issue-heading">
        <h1>
          <small>{item.no}</small>
          {cn ? item.name : item.en}
        </h1>
        {mode === "view" ? (
          <div className="study-actions">
            {score >= 0 && !reducedMotion && (
              <button
                className="study-entry"
                onClick={() => switchMode("study", score)}
              >
                {cn ? parts[score][0] : "Motion timeline"} ↗
              </button>
            )}
            <button className="study-entry" onClick={() => switchMode("study")}>
              {parts.length}
              {cn ? " 个交互拆解" : " studies"} ↗
            </button>
          </div>
        ) : mode === "source" ? (
          <a className="kit-download" href={"/kits/" + slug + ".zip"} download>
            {cn ? "下载完整项目" : "Download project"} ↓
          </a>
        ) : (
          <p>{cn ? item.intro : "Interactive example in Chinese"}</p>
        )}
      </div>
      {!cn && mode === "view" && (
        <p className="study-context">Interactive example in Chinese</p>
      )}
      {mode === "study" && (
        <section className="issue-study" lang="zh-CN">
          <div ref={rail} aria-label="组件目录">
            {parts.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === part}
                onClick={() => {
                  pick(i);
                  link("#study-" + (i + 1));
                  reveal(false);
                  reset((n) => n + 1);
                }}
              >
                <small>{String(i + 1).padStart(2, "0")}</small>
                {label}
              </button>
            ))}
          </div>
          <article>
            <header className="issue-row">
              <h2>{title}</h2>
              <button onClick={() => reset((n) => n + 1)}>重新体验</button>
              <button aria-expanded={code} onClick={() => reveal(!code)}>
                {code ? "收起代码 ↑" : "实现片段 ↓"}
              </button>
            </header>
            <p key={title}>{action}</p>
            {code && (
              <div className="source-desk">
                <div>
                  {fileData.name} · 局部实现
                  <CopySource source={snippet} />
                </div>
                <p className="snippet-info">
                  {target === "Score.tsx"
                    ? "由 Score 的 cue 函数绑定时间轴与画面。"
                    : "片段依赖所在组件的状态和样式。"}
                  <a href={"/kits/" + slug + ".zip"} download>
                    下载完整项目 ↓
                  </a>
                </p>
                <pre tabIndex={0}>{snippet}</pre>
              </div>
            )}
            <div
              className="lesson-demo"
              key={part + "-" + attempt}
              data-case={slug + "-" + part}
            >
              {target === "Score.tsx" && <Score slug={slug} {...playback} />}
              <View lesson={part} {...playback} />
            </div>
            <footer>{why}</footer>
          </article>
        </section>
      )}
      {mode === "source" && (
        <section className="source-desk">
          <p className="study-context">
            React 19 · TypeScript · Vite　
            {cn
              ? "解压后运行 npm install 和 npm run dev。项目含入口、样式和所需素材。"
              : "Run npm install and npm run dev. Includes styles and required assets."}
          </p>
          <div className="file-actions">
            <div className="file-rail">
              {files.map(({ name }, i) => (
                <button
                  key={name}
                  aria-pressed={i === file}
                  onClick={(e) => {
                    show(i);
                    const tab = e.currentTarget,
                      rail = tab.parentElement!;
                    rail.scrollLeft =
                      tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2;
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <CopySource source={files[file].source} />
          </div>
          <pre tabIndex={0} key={file}>
            {files[file].source}
          </pre>
        </section>
      )}
      <div className="live-edition" lang="zh-CN" hidden={mode !== "view"}>
        <View {...playback} />
      </div>
    </main>
  );
}
