"use client";
import { useLayoutEffect, useRef, useState } from "react";
import "./trial.css";

const chapters = [
  [
    "换行",
    "翻开一本书，试着用一张白纸遮住右边三分之一。字没有变大，眼睛却更容易找到下一行的开头。把纸再往左移一点，读起来又开始磕绊。",
  ],
  [
    "页边",
    "我给校样做的第一个标记，常常落在一个什么都没印的地方。那里应该多空半行。用铅笔在页边轻轻画一下，再翻到下一页。",
  ],
  [
    "校样",
    "有时，一页校样最后只改了一个空行。把两张纸并排放好，隔天再读，往往就能决定该留哪一个。",
  ],
];
const passage = chapters.map((c) => c[1]).join(" ");
type RangePair = [number, number];
function findAll(term: string) {
  const matches: RangePair[] = [];
  if (term)
    for (
      let i = passage.indexOf(term);
      i !== -1;
      i = passage.indexOf(term, i + term.length)
    )
      matches.push([i, i + term.length]);
  return matches;
}
export function ReadingTrial({
  mode = "contents",
}: {
  mode?: "contents" | "progress" | "find" | "note";
}) {
  const scroll = useRef<HTMLDivElement>(null);
  const [index, at] = useState(0),
    [percent, progress] = useState(0);
  const [term, query] = useState("纸"),
    [focus, move] = useState(0);
  const [selection, select] = useState<RangePair | null>(null),
    [note, store] = useState<RangePair | null>(null);
  const prose = useRef<HTMLParagraphElement>(null);
  const lookup = mode === "find",
    annotate = mode === "note";
  const spans = lookup ? findAll(term) : note ? [note] : [];
  function go(to: number) {
    const box = scroll.current!;
    box.scrollTo({
      top: (box.children[to] as HTMLElement).offsetTop,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function step(offset: number) {
    if (spans.length) move((focus + offset + spans.length) % spans.length);
  }
  useLayoutEffect(() => {
    const box = scroll.current;
    if (!box) return;
    function sync() {
      const s = scroll.current!;
      const value = Math.round(
        (100 * s.scrollTop) / Math.max(1, s.scrollHeight - s.clientHeight),
      );
      progress(value);
      at(
        Array.from(s.children).filter(
          (node) =>
            (node as HTMLElement).offsetTop <=
            s.scrollTop + s.clientHeight * 0.32,
        ).length - 1,
      );
    }
    const obs = new ResizeObserver(sync);
    obs.observe(box);
    box.addEventListener("scroll", sync);
    return () => {
      obs.disconnect();
      box.removeEventListener("scroll", sync);
    };
  }, []);
  useLayoutEffect(() => {
    const el = prose.current?.querySelector<HTMLElement>(
      "mark[data-current=true]",
    );
    if (!el || !lookup) return;
    const parent = prose.current!;
    const top = el.offsetTop;
    if (
      top < parent.scrollTop ||
      top + el.offsetHeight > parent.scrollTop + parent.clientHeight
    )
      parent.scrollTo({
        top: top - parent.clientHeight * 0.36,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }, [term, focus, lookup]);
  function capture() {
    const s = window.getSelection(),
      root = prose.current;
    if (!s || !root || !s.rangeCount) return;
    const r = s.getRangeAt(0);
    if (!root.contains(r.commonAncestorContainer) || !s.toString().trim())
      return;
    const head = r.cloneRange();
    head.selectNodeContents(root);
    head.setEnd(r.startContainer, r.startOffset);
    const start = head.toString().length;
    select([start, start + r.toString().length]);
  }
  const highlighted = spans.map(([a, b], i) => (
    <span key={a}>
      {passage.slice(i ? spans[i - 1][1] : 0, a)}
      <mark data-current={lookup && focus === i}>{passage.slice(a, b)}</mark>
    </span>
  ));
  return (
    <div className="reading-trial">
      {lookup || annotate ? (
        <>
          {lookup ? (
            <div className="trial-tools">
              <input
                aria-label="查找样张"
                spellCheck={false}
                value={term}
                onChange={(e) => {
                  query(e.target.value);
                  move(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing)
                    step(e.shiftKey ? -1 : 1);
                }}
              />
              <span role="status">
                {spans.length ? focus + 1 : 0} / {spans.length}
              </span>
              <button
                aria-label="上一个匹配"
                disabled={spans.length < 2}
                onClick={() => step(-1)}
              >
                ↑
              </button>
              <button
                aria-label="下一个匹配"
                disabled={spans.length < 2}
                onClick={() => step(1)}
              >
                ↓
              </button>
            </div>
          ) : (
            <div className="trial-tools">
              <button
                onClick={() => {
                  const r = document.createRange();
                  r.selectNodeContents(prose.current!);
                  const s = window.getSelection();
                  s?.removeAllRanges();
                  s?.addRange(r);
                  capture();
                }}
              >
                全选
              </button>
              <button
                disabled={!selection}
                onClick={() => {
                  store(selection);
                  select(null);
                  window.getSelection()?.removeAllRanges();
                }}
              >
                标记选区
              </button>
              <button
                disabled={!note}
                onClick={() => {
                  store(null);
                  select(null);
                }}
              >
                清除
              </button>
            </div>
          )}
          <p
            className="trial-line"
            ref={prose}
            tabIndex={0}
            onPointerUp={capture}
            onKeyUp={capture}
            onTouchEnd={capture}
          >
            {highlighted}
            {passage.slice(spans.at(-1)?.[1] ?? 0)}
          </p>
        </>
      ) : (
        <>
          <div className="trial-tools">
            {chapters.map(([label], i) => (
              <button
                key={label}
                onClick={() => go(i)}
                aria-current={index === i ? "location" : undefined}
              >
                {label}
              </button>
            ))}
            <span>{percent}%</span>
          </div>
          {mode === "progress" && (
            <div
              className="trial-progress"
              role="progressbar"
              aria-label="短文进度"
              aria-valuenow={percent}
            >
              <i style={{ scale: percent / 100 + " 1" }} />
            </div>
          )}
          <div
            className="trial-stack"
            ref={scroll}
            tabIndex={0}
            aria-label="试读短文"
          >
            {chapters.map(([label, body], i) => (
              <section key={label}>
                <h4>{label}</h4>
                <p>{body}</p>
                {i === 2 && <button onClick={() => go(0)}>回到开头 ↑</button>}
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
