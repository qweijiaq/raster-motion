"use client";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { usePreferences } from "@/lib/preferences";
import Link from "next/link";
import { TabLine } from "@/components/ui/TabLine";

import { issues, recipes, relatedSlugs } from "./issues";
import { useInspector } from "@/components/detail/Inspector";
import { CopySource, type ExampleProps } from "./Controls";
import { TopicStudioDeck } from "./TopicStudioDeck";
import Photography from "./Photography";
import Music from "./Music";
import Report from "./Report";
import { Score } from "./Score";
import Booking from "./Booking";
import GridLab from "./GridLab";
import ColorLab from "./ColorLab";
import TimeLab from "./TimeLab";
import GestureLab from "./GestureLab";
import FeedbackLab from "./FeedbackLab";
const hasStudioDeck = new Set(["photography", "music", "data", "forms"]);
const views: Record<string, React.ComponentType<ExampleProps>> = {
  gesture: GestureLab,
  photography: Photography,
  music: Music,
  data: Report,
  forms: Booking,
  grid: GridLab,
  color: ColorLab,
  time: TimeLab,
  feedback: FeedbackLab,
};
export default function Workbench({
  slug,
  files,
}: {
  slug: string;
  files: { name: string; source: string }[];
}) {
  const { lang, autoDemo, reducedMotion } = usePreferences();
  const inspect = useInspector();
  const cn = lang === "zh",
    playback = { autoDemo, reducedMotion };
  const rail = useRef<HTMLDivElement>(null);
  const item = issues.find((i) => i.slug === slug)!,
    next = issues[Number(item.no) % issues.length];
  const [mode, change] = useState("view"),
    [part, pick] = useState(0),
    [file, show] = useState(0);
  const [linked, setLinked] = useState(false);
  const excerpt = useRef<HTMLElement>(null);
  const fileRail = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const [code, reveal] = useState(false),
    [attempt, reset] = useState(0),
    [slowPreview, setSlowPreview] = useState(false),
    [liveVars, setLiveVars] = useState<Record<string, string>>({});
  const View = views[slug],
    parts = recipes[slug];
  const [title, action, why, begin, end, target] = parts[part];
  const fileData = files.find((f) => f.name === target) ?? files[0];
  const from = fileData.source.indexOf(begin),
    inclusive = end.startsWith("+"),
    marker = inclusive ? end.slice(1) : end,
    to = from >= 0 ? fileData.source.indexOf(marker, from + begin.length) : -1;
  const hasSnippet = from >= 0 && to >= 0;
  const startLine = fileData.source.lastIndexOf("\n", from) + 1;
  const endLine = to + (inclusive ? marker.length : 0);
  const snippetLines = hasSnippet
    ? fileData.source.slice(startLine, endLine).trimEnd().split("\n")
    : [];
  const indent = Math.min(
    ...snippetLines
      .filter((line) => line.trim())
      .map((line) => line.search(/\S/)),
  );
  const score = parts.findIndex((p) => p[5] === "Score.tsx");
  const prelude =
    target === "Score.tsx" && hasSnippet
      ? fileData.source.slice(
          fileData.source.indexOf("type Cue"),
          fileData.source.indexOf("function develop"),
        )
      : "";
  const snippet =
    prelude + snippetLines.map((line) => line.slice(indent)).join("\n");
  // The full file stays copyable verbatim. Position only its own scroll pane.
  useLayoutEffect(() => {
    const bar = fileRail.current;
    const selected = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && selected && bar.scrollWidth > bar.clientWidth)
      bar.scrollLeft =
        selected.offsetLeft - (bar.clientWidth - selected.offsetWidth) / 2;
    const focus = excerpt.current;
    if (!focus) return;
    const pane = focus.parentElement!;
    pane.scrollTop +=
      focus.getBoundingClientRect().top - pane.getBoundingClientRect().top - 24;
  }, [mode, file, part]);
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
        setLinked(true);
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
  function follow(index: number) {
    if (!parts[index]) return;
    pick(index);
    setLinked(true);
    reveal(false);
  }
  function switchMode(value: string, index = part) {
    if (value === "source" && linked) show(files.indexOf(fileData));
    if (value === "study") {
      setLinked(true);
      if (index !== part) reveal(false);
    }
    const viaButton =
      value === "study" &&
      mode !== "study" &&
      !nav.current?.contains(document.activeElement);
    if (viaButton)
      requestAnimationFrame(() =>
        nav.current
          ?.querySelector<HTMLElement>("[role=tab][aria-selected=true]")
          ?.focus({ preventScroll: true }),
      );
    pick(index);
    link(value === "study" ? "#study-" + (index + 1) : "");
    document
      .querySelectorAll<HTMLAudioElement>(".feature audio")
      .forEach((a) => a.pause());
    change(value);
  }

  return (
    <main className="frame series feature">
      <div className="edition-bar" ref={nav}>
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
              <span className="study-cue" key={linked ? part : -1}>
                {linked
                  ? cn
                    ? "拆解 · " + title
                    : "Study " + String(part + 1).padStart(2, "0")
                  : parts.length + (cn ? " 个交互拆解" : " studies")}{" "}
                ↗
              </span>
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
      {cn && mode === "view" && (
        <div className="topic-overview-lead">
          <p>{item.intro}</p>
          <small>
            {["gesture", "grid", "color", "time", "feedback"].includes(slug)
              ? "全章已纵向展开 · 向下滚动阅读并随时动手试玩"
              : "直接操作画布 · 切换「拆解」查看局部原理"}
          </small>
        </div>
      )}
      {mode === "study" && (
        <section className="issue-study" lang="zh-CN">
          <div ref={rail} aria-label="组件目录">
            {parts.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === part}
                onClick={() => {
                  follow(i);
                  link("#study-" + (i + 1));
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
              {hasSnippet ? (
                <button aria-expanded={code} onClick={() => reveal(!code)}>
                  {code ? "收起代码 ↑" : "实现片段 ↓"}
                </button>
              ) : (
                <button onClick={() => switchMode("source")}>
                  {cn ? "查看完整源码 ↗" : "Open full source ↗"}
                </button>
              )}
            </header>
            <p key={title}>{action}</p>
            {code && hasSnippet && (
              <div className="source-desk">
                <div>
                  {fileData.name} · 局部实现
                  <CopySource
                    key={part}
                    source={snippet}
                    label={cn ? "复制片段" : "Copy snippet"}
                  />
                </div>
                <p className="snippet-info">
                  {target === "Score.tsx"
                    ? "由 Score 的 cue 函数绑定时间轴与画面。"
                    : "片段依赖所在组件的状态和样式。"}
                  <a href={"/kits/" + slug + ".zip"} download>
                    {cn ? "下载完整项目" : "Download project"} ↓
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
            <footer className="study-footer">
              <span>{why}</span>
              {relatedSlugs[slug]?.[part] && (
                <button
                  type="button"
                  className="study-related"
                  onClick={(e) =>
                    inspect(relatedSlugs[slug][part], e.currentTarget)
                  }
                >
                  {cn ? "在组件库中打开对应动效 ↗" : "Open in library ↗"}
                </button>
              )}
            </footer>
          </article>
        </section>
      )}
      {mode === "source" && (
        <section className="source-desk">
          <p className="study-context">
            React 19 · TypeScript · Vite　
            {linked && hasSnippet && files[file] === fileData ? (
              <a
                className="source-back"
                href={"#study-" + (part + 1)}
                onClick={(e) => {
                  e.preventDefault();
                  switchMode("study");
                }}
              >
                {cn
                  ? title +
                    " · 第 " +
                    fileData.source.slice(0, startLine).split("\n").length +
                    " 行"
                  : "Study " +
                    (part + 1) +
                    " · Line " +
                    fileData.source.slice(0, startLine).split("\n").length}{" "}
                ↗
              </a>
            ) : cn ? (
              "解压后运行 npm install 和 npm run dev。"
            ) : (
              "Run npm install and npm run dev."
            )}
          </p>
          <div className="file-actions">
            <div className="file-rail" ref={fileRail}>
              {files.map(({ name }, i) => (
                <button
                  key={name}
                  aria-pressed={i === file}
                  onClick={() => show(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <CopySource
              key={file}
              source={files[file].source}
              label={cn ? "复制文件" : "Copy file"}
            />
          </div>
          <pre tabIndex={0} key={file}>
            {linked && hasSnippet && fileData === files[file] ? (
              <>
                {fileData.source.slice(0, startLine)}
                <mark ref={excerpt}>
                  {fileData.source.slice(startLine, endLine)}
                </mark>
                {fileData.source.slice(endLine)}
              </>
            ) : (
              files[file].source
            )}
          </pre>
        </section>
      )}
      <div
        className={"live-edition" + (slowPreview ? " is-slow-preview" : "")}
        style={liveVars as React.CSSProperties}
        lang="zh-CN"
        hidden={mode !== "view"}
      >
        <View {...playback} onStudy={follow} />
        {hasStudioDeck.has(slug) && (
          <TopicStudioDeck
            slug={slug as "photography" | "music" | "data" | "forms"}
            slowMo={slowPreview}
            onToggleSlow={() => setSlowPreview((v) => !v)}
            onOpenStudy={() => switchMode("study")}
            onLiveVars={setLiveVars}
          />
        )}
      </div>
    </main>
  );
}
