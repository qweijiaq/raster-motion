"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePreferences } from "@/lib/preferences";
import {
  Shelf,
  Answer,
  Article,
  MoyuScene,
  PenpalScene,
  DenghuoScene,
} from "./Scenes";
import "./lab.css";
const studies = [
  {
    slug: "reading-notes",
    name: ["Shelf", "书架筛选"],
    title: ["Keep the book in sight", "筛选之后，书去了哪里？"],
    hint: [
      "Switch from All to To read. Follow the green cover.",
      "从「全部」切到「待读」，留意绿色的《夜行列车》。",
    ],
    a: [
      "The book jumps from the third slot to the first. Returning books fade in.",
      "保留的书直接换位，切回全部时，重新出现的书依次淡入。",
    ],
    b: [
      "The same cover travels to its new slot. Only the other books fade.",
      "保留的书沿书架滑到新位置，其余书先淡出。切回全部时，原书沿途返回。",
    ],
    steps: ["inbox", "all", "finished", "all"],
    View: Shelf,
  },
  {
    slug: "knowledge-graph",
    name: ["Citations", "引文核对"],
    title: ["Read a claim beside its source", "核对引文时，保留答案"],
    hint: [
      "Open citation 1. Can you compare the two sentences without closing the source?",
      "点正文里的引文 1，试试能否同时读到答案和它引用的原句。",
    ],
    a: [
      "A drawer opens over a blurred answer. Close it to read the claim again.",
      "来源抽屉滑入，背景模糊。想重读答案，需要先关掉抽屉。",
    ],
    b: [
      "An excerpt opens below the answer. Switch citations without losing your place.",
      "原文在回答下方展开，对应句子同步标亮。点另一条引文即可切换对照。",
    ],
    steps: ["cite1", "close", "cite2", "close"],
    View: Answer,
  },
  {
    slug: "folio",
    name: ["Contents", "目录跳转"],
    title: ["Find the landing point", "目录跳转后，一眼找到标题"],
    hint: [
      "Open the contents and jump to the last section. Watch the first line as the page settles.",
      "打开目录，跳到「到站以后」。留意滚动停止时，视线先落在哪里。",
    ],
    a: [
      "The contents panel closes as the article scrolls to the heading.",
      "目录收起，正文平滑滚到标题。",
    ],
    b: [
      "A short wash appears under the destination heading, then recedes.",
      "滚动结束时，目标标题下方浮出一笔浅墨，稍停后淡去。手动滚动会取消提示。",
    ],
    steps: ["menu", "s2", "menu", "s0"],
    View: Article,
  },
  {
    slug: "moyu-desk",
    name: ["Stealth", "摸鱼浮窗"],
    title: ["Hide softly, return to the exact line", "隐藏之后，还能找回刚才那一行吗？"],
    hint: [
      "Toggle the boss key, then return to reading.",
      "点击「老板键」隐藏正文，再点击恢复阅读。",
    ],
    a: [
      "A solid blackout cover hides the page and drops the reading line anchor.",
      "实心黑幕硬切遮挡，恢复后失去刚才读到的位置。",
    ],
    b: [
      "A frosted veil softens the text while preserving the active line highlight.",
      "柔化遮罩轻淡退隐并记住阅读锚点，恢复瞬间回到原句。",
    ],
    steps: ["veil", "read", "veil", "read"],
    View: MoyuScene,
  },
  {
    slug: "english-penpal",
    name: ["Polish", "笔友润色"],
    title: ["Polish without blocking the letter", "润色建议，不该遮住整封信"],
    hint: [
      "Open the polish suggestion and compare the surrounding sentence.",
      "点击「润色建议」，对比能否同时读到上下文。",
    ],
    a: [
      "A modal covers the letter so you cannot compare the phrase in context.",
      "居中弹窗遮住正文，必须关掉弹窗才能核对上下文。",
    ],
    b: [
      "Strike-through edits appear inline right inside the sentence.",
      "划线修订直接落在句子原位，前后文始终留在视野内。",
    ],
    steps: ["polish", "orig", "polish", "orig"],
    View: PenpalScene,
  },
  {
    slug: "denghuo",
    name: ["Shelf lamp", "灯火抽书"],
    title: ["Lift one spine without jostling the shelf", "抽出一本书时，别惊动整排书"],
    hint: [
      "Click between spines 02 and 03.",
      "在「02 嫌疑人」与「03 解忧店」之间切换点选。",
    ],
    a: [
      "Selecting a spine widens it and pushes every neighbor sideways.",
      "选中书脊突然变宽，把整排邻书横向挤开跳动。",
    ],
    b: [
      "Only the selected spine lifts and warms in place; neighbors stay calm.",
      "仅当前书脊轻倾抬出并点亮暖光，其余书稳留在原位。",
    ],
    steps: ["s2", "s0", "s3", "s1"],
    View: DenghuoScene,
  },
];
export type SceneProps = {
  value: string;
  act: (v: string) => void;
  experiment: boolean;
  slow: boolean;
  reduce: boolean;
};
export function Lab({ project }: { project: string }) {
  const { lang, reducedMotion, autoDemo } = usePreferences();
  const cn = lang === "zh",
    l = cn ? 1 : 0;
  const item = studies.find((x) => x.slug === project)!;
  const { View } = item;
  const initial =
    project === "reading-notes"
      ? "all"
      : project === "folio"
        ? "s0"
        : project === "moyu-desk"
          ? "read"
          : project === "english-penpal"
            ? "orig"
            : project === "denghuo"
              ? "s1"
              : "close";
  const [value, setValue] = useState(initial);
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState(autoDemo);
  const [cycle, setCycle] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const choose = (key: string) => {
    setMenu(key === "menu");
    if (key !== "menu" && key !== "dismiss") setValue(key);
  };
  function take() {
    setPlaying(false);
  }
  function act(key: string) {
    take();
    choose(key);
  }
  function replay() {
    setMenu(false);
    setValue(initial);
    setCycle((c) => c + 1);
    setPlaying(true);
  }
  useEffect(() => {
    if (!playing || reducedMotion) {
      setPlaying(false);
      return;
    }
    let timer = 0,
      cancelled = false;
    const panels = Array.from(
      root.current!.querySelectorAll<HTMLElement>(".sample"),
    );
    function step(n: number) {
      if (cancelled) return;
      if (n === item.steps.length) {
        setPlaying(false);
        return;
      }
      const action = item.steps[n];
      panels.forEach((el) => {
        const target = el.querySelector<HTMLElement>(
          '[data-act="' + action + '"]',
        );
        if (!target) return;
        const box = el.getBoundingClientRect(),
          dest = target.getBoundingClientRect();
        const cursor = el.querySelector<HTMLElement>(".lab-pointer")!;
        cursor.style.opacity = "1";
        cursor.style.transform =
          "translate(" +
          (dest.left - box.left + dest.width * 0.56) +
          "px," +
          (dest.top - box.top + dest.height * 0.57) +
          "px)";
      });
      timer = window.setTimeout(() => {
        if (cancelled) return;
        panels.forEach((el) =>
          el
            .querySelector(".lab-pointer svg")
            ?.animate(
              [
                { transform: "scale(1)" },
                { transform: "scale(.72)" },
                { transform: "scale(1)" },
              ],
              { duration: 230 },
            ),
        );
        choose(action);
        timer = window.setTimeout(
          () => step(n + 1),
          (action === "menu" ? 650 : action.startsWith("cite") ? 2200 : 1320) *
            (slow ? 1.7 : 1),
        );
      }, 650);
    }
    timer = window.setTimeout(() => step(0), 650);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [cycle, playing, item, reducedMotion, slow]);
  return (
    <main className="frame lab">
      <div className="lab-bar">
        <nav aria-label={cn ? "对比" : "Comparisons"}>
          <Link href="/lab">{cn ? "索引" : "Index"}</Link>
          {studies.map((s) => (
            <Link
              key={s.slug}
              href={"/lab/" + s.slug}
              aria-current={project === s.slug ? "page" : undefined}
            >
              {s.name[l]}
            </Link>
          ))}
        </nav>
        <div className="lab-controls">
          <button
            disabled={reducedMotion}
            aria-pressed={slow}
            onClick={() => {
              setSlow(!slow);
              if (playing) replay();
            }}
          >
            {slow ? "1×" : "0.5×"}{" "}
            {cn ? (slow ? "正常" : "慢放") : slow ? "Normal" : "Slow"}
          </button>
          <button
            disabled={reducedMotion}
            className="lab-play"
            onClick={playing ? () => setPlaying(false) : replay}
          >
            <svg viewBox="0 0 16 16" width="14" fill="currentColor" aria-hidden>
              <path d={playing ? "M3 3h10v10H3Z" : "M3 1 14 8 3 15Z"} />
            </svg>
            {cn
              ? playing
                ? "停止演示"
                : "同步重播"
              : playing
                ? "Stop demo"
                : "Replay both"}
          </button>
        </div>
      </div>
      <h1>{item.title[l]}</h1>
      <p>
        {item.hint[l]}{" "}
        {cn ? "操作任意一侧，两边同步。" : "Try either side to control both."}
      </p>
      <div
        ref={root}
        className="pair"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            take();
            if (menu) setMenu(false);
            else if (project === "knowledge-graph") setValue("close");
          }
        }}
      >
        {[false, true].map((experiment, i) => (
          <section key={i}>
            <h2>
              <b>{i ? "B" : "A"}</b>
              {cn
                ? i
                  ? "实验版"
                  : "基础版"
                : i
                  ? "Experiment"
                  : "Original behavior"}
            </h2>
            <div
              lang="zh"
              className={"sample" + (slow ? " slow" : "")}
              onPointerDownCapture={take}
              onKeyDownCapture={take}
              onWheelCapture={take}
            >
              <View
                experiment={experiment}
                value={value}
                act={act}
                slow={slow}
                reduce={reducedMotion}
                menu={menu}
              />
              {playing && !reducedMotion && (
                <div className="lab-pointer" aria-hidden>
                  <svg viewBox="0 0 26 32">
                    <path
                      d="M2 2 23 18 13 19 8 29Z"
                      fill="#161617"
                      stroke="white"
                      strokeWidth="2.3"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
            <p>{(i ? item.b : item.a)[l]}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
