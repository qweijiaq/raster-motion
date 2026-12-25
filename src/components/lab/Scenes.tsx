"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SceneProps } from "./Lab";
const books = [
  ["漫游手记", "林一白", "reading", "#444444", "42%"],
  ["掌控习惯", "詹姆斯·克利尔", "finished", "#222222", "100%"],
  ["夜行列车", "陈默", "inbox", "#23463e", "0%"],
];
export function Shelf({ value, experiment, act }: SceneProps) {
  const all = value === "all";
  const previous = useRef(value);
  useLayoutEffect(() => {
    previous.current = value;
  }, [value]);
  const count = all ? 3 : 1;
  return (
    <div className="shelf-sim">
      <header>
        书架 <small>{count} 本书</small>
      </header>
      <nav aria-label="阅读状态">
        {[
          ["all", "全部"],
          ["inbox", "待读"],
          ["reading", "在读"],
          ["finished", "读完"],
        ].map(([key, label]) => (
          <button
            key={key}
            aria-pressed={value === key}
            data-act={key}
            onClick={() => act(key)}
          >
            {label} <small>{key === "all" ? 3 : 1}</small>
          </button>
        ))}
      </nav>
      <div className={"shelf-row " + (experiment ? "moving" : "")}>
        {books.map(([title, author, status, color, progress], i) => {
          const visible = all || status === value;
          if (!visible && !experiment) return null;
          const index = all || !visible ? i : 0;
          return (
            <div
              key={status}
              className="volume"
              data-book={status}
              aria-hidden={!visible}
              style={{
                transform: `translateX(${index * 131}%)`,
                opacity: visible ? 1 : 0,
                zIndex: visible ? 2 : 1,
                animation:
                  !experiment &&
                  previous.current !== "all" &&
                  previous.current !== status &&
                  all
                    ? `incoming var(--time) ease-out ${i * 40}ms backwards`
                    : undefined,
              }}
            >
              <div className="binding" style={{ backgroundColor: color }}>
                <strong>{title}</strong>
                <span>{author}</span>
                <svg viewBox="0 0 64 64" aria-hidden>
                  {Array.from({ length: 14 }, (_, j) => (
                    <ellipse
                      key={j}
                      rx={8 + i * 2}
                      ry="29"
                      cx="32"
                      cy="32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth=".85"
                      transform={`rotate(${(j * 180) / 14} 32 32)`}
                    />
                  ))}
                </svg>
              </div>
              <div className="book-label">
                {title}
                <small>{progress}</small>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
const notes = [
  [
    "参观者更喜欢图像。",
    "入场后，三位参观者先看图，再看说明。",
    "展厅观察记录",
    "04",
    "先看图，再看说明",
  ],
  [
    "他们随后回到入口看地图。",
    "离开展厅前，三人又回到入口查看地图。",
    "动线记录",
    "07",
    "回到入口查看地图",
  ],
];
export function Answer({ value, experiment, act }: SceneProps) {
  const id = value === "cite1" ? 0 : value === "cite2" ? 1 : -1;
  const open = id >= 0;
  const [last, setLast] = useState(0);
  useEffect(() => {
    if (open) setLast(id);
  }, [id, open]);
  const [, quote, source, page, match] = notes[open ? id : last];
  const [begin, end] = quote.split(match);
  const root = useRef<HTMLDivElement>(null);
  function close() {
    act("close");
    requestAnimationFrame(() =>
      root.current
        ?.querySelector<HTMLButtonElement>('[data-act="cite' + (id + 1) + '"]')
        ?.focus({ preventScroll: true }),
    );
  }
  return (
    <div
      ref={root}
      className={
        "answer-sim " + (experiment ? "inline-evidence" : "drawer-evidence")
      }
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          close();
        }
      }}
    >
      <div inert={open && !experiment}>
        <small>资料问答</small>
        <h3>观众是怎样看展的？</h3>
        <p>
          {notes.map(([sentence], i) => (
            <span key={i} className={experiment && id === i ? "linked" : ""}>
              {sentence}
              <button
                className="source-num"
                aria-label={"引文 " + (i + 1)}
                aria-expanded={id === i}
                data-act={"cite" + (i + 1)}
                onClick={() => {
                  if (id === i) {
                    close();
                    return;
                  }
                  act("cite" + (i + 1));
                  if (!experiment)
                    requestAnimationFrame(() =>
                      root.current
                        ?.querySelector<HTMLButtonElement>('[data-act="close"]')
                        ?.focus({ preventScroll: true }),
                    );
                }}
              >
                {i + 1}
              </button>
            </span>
          ))}
        </p>
      </div>
      {(open || experiment) && (
        <div
          className="source-wrap"
          inert={!open}
          data-open={open}
          onClick={(e) => {
            if (!experiment && e.target === e.currentTarget) close();
          }}
        >
          <div className="source-slip">
            <header>
              <strong>{experiment ? "原文对照" : "来源追溯"}</strong>
              <button data-act="close" onClick={close}>
                关闭
              </button>
            </header>
            <small>
              {source}　/　第 {page} 页
            </small>
            <p key={id}>
              {begin}
              <mark>{match}</mark>
              {end}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
const chapters = [
  [
    "清晨的站台",
    "六点十一分，站台上的灯还亮着。卖报纸的老人把一摞晚报搬回屋里，腾出地方放今天的晨报。",
    "我在车窗上画了一条线。雾气很快又合了起来。",
  ],
  [
    "穿过山谷",
    "火车转过一个弯，河流忽然到了另一边。对面的孩子追着窗外的白鸟，从左边跑到右边。",
    "隧道里，车窗映出一排睡着的人。",
  ],
  [
    "到站以后",
    "站牌上只有两个字。父亲站在那两个字下面，手里拿着一把没有撑开的伞。",
    "我们沿着河堤走回家。一路上，他只问了一句，车上冷不冷。",
  ],
];
export function Article({
  value,
  experiment,
  act,
  menu,
  slow,
  reduce,
}: SceneProps & { menu: boolean }) {
  const page = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    drawer = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState(-1);
  const index = Number(value.slice(1));
  useLayoutEffect(() => {
    const el = page.current!;
    setPulse(-1);
    const dest = index * el.clientHeight;
    if (Math.abs(dest - el.scrollTop) < 1) return;
    let cancelled = false;
    const done = () => {
      if (
        !cancelled &&
        experiment &&
        !reduce &&
        Math.abs(el.scrollTop - dest) < 2
      )
        setPulse(index);
    };
    const cancel = () => {
      cancelled = true;
      setPulse(-1);
    };
    el.addEventListener("scrollend", done, { once: true });
    el.addEventListener("wheel", cancel);
    el.addEventListener("touchstart", cancel);
    let frame = 0;
    if (slow && !reduce) {
      const initial = el.scrollTop,
        start = performance.now();
      const step = (t: number) => {
        if (cancelled) return;
        const k = Math.min(1, (t - start) / 900);
        el.scrollTop = initial + (dest - initial) * k * k * (3 - 2 * k);
        if (k < 1) frame = requestAnimationFrame(step);
        else done();
      };
      frame = requestAnimationFrame(step);
    } else el.scrollTo({ top: dest, behavior: reduce ? "instant" : "smooth" });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scrollend", done);
      el.removeEventListener("wheel", cancel);
      el.removeEventListener("touchstart", cancel);
    };
  }, [index, slow, reduce, experiment]);
  function back(action: string) {
    act(action);
    requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
  }
  return (
    <div
      className="article-sim"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          e.stopPropagation();
          back("dismiss");
        }
      }}
    >
      <div inert={menu} className="paper-head">
        <strong>旅途随笔</strong>
        <span>随笔　 /　慢车回乡</span>
        <button
          ref={toggle}
          data-act="menu"
          aria-expanded={menu}
          onClick={() => {
            act("menu");
            requestAnimationFrame(() =>
              drawer.current
                ?.querySelector("button")
                ?.focus({ preventScroll: true }),
            );
          }}
        >
          目录
        </button>
      </div>
      <div className="paper-pages" inert={menu} ref={page}>
        {chapters.map(([title, a, b], i) => (
          <div key={title}>
            <h3>
              <span
                className={pulse === i ? "arrival" : ""}
                onAnimationEnd={() => setPulse(-1)}
              >
                {title}
              </span>
            </h3>
            <p>{a}</p>
            <p>{b}</p>
          </div>
        ))}
      </div>
      <div
        className="toc-sheet"
        ref={drawer}
        data-open={menu}
        inert={!menu}
        onClick={(e) => {
          if (e.currentTarget === e.target) back("dismiss");
        }}
      >
        <nav aria-label="文章目录">
          <header>
            目录
            <button onClick={() => back("dismiss")} aria-label="关闭目录">
              ×
            </button>
          </header>
          {chapters.map(([title], i) => (
            <button
              data-act={"s" + i}
              key={title}
              aria-current={i === index ? "location" : undefined}
              onClick={() => back("s" + i)}
            >
              {title}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function MoyuScene({ value, experiment, act }: SceneProps) {
  const veiled = value === "veil";
  return (
    <div className="moyu-sim">
      <header>
        <span>摸鱼阅读 · 隐身浮窗</span>
        <button
          type="button"
          data-act={veiled ? "read" : "veil"}
          onClick={() => act(veiled ? "read" : "veil")}
        >
          {veiled ? "恢复阅读" : "老板键"}
        </button>
      </header>
      <div className={"moyu-body" + (veiled ? " is-veiled" : "") + (experiment ? " is-exp" : "")}>
        <p>第一段：清晨的列车停在站台。</p>
        <p className={experiment || !veiled ? "is-anchor" : ""}>
          第二段：报纸刚好摊开在长椅上（阅读锚点）。
        </p>
        <p>第三段：日光穿过玻璃落在页边。</p>
        {veiled && (
          <div className={"moyu-cover" + (experiment ? " is-soft" : " is-hard")}>
            {experiment ? "已柔化隐藏 · 记住第 2 行" : "屏保模式"}
          </div>
        )}
      </div>
    </div>
  );
}

export function PenpalScene({ value, experiment, act }: SceneProps) {
  const polished = value === "polish";
  return (
    <div className="penpal-sim">
      <header>
        <span>Penpal · 伦敦来信</span>
        <button
          type="button"
          data-act={polished ? "orig" : "polish"}
          onClick={() => act(polished ? "orig" : "polish")}
        >
          {polished ? "查看原文" : "润色建议"}
        </button>
      </header>
      <div className="penpal-body">
        <p>
          Hi! I watched the morning fog drift past the bridge. The train was{" "}
          {polished && experiment ? (
            <>
              <del>very good</del> <em>spot on time</em>
            </>
          ) : (
            "very good"
          )}{" "}
          today.
        </p>
        <p className="penpal-sub">Write back when you have a quiet evening.</p>
        {polished && !experiment && (
          <div className="penpal-modal">
            <strong>润色建议</strong>
            <p>把 very good 改成 spot on time。</p>
            <button type="button" data-act="orig" onClick={() => act("orig")}>
              关闭弹窗
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function DenghuoScene({ value, experiment, act }: SceneProps) {
  const books = [
    ["s0", "01", "白夜行"],
    ["s1", "02", "嫌疑人"],
    ["s2", "03", "解忧店"],
    ["s3", "04", "秘密"],
  ];
  return (
    <div className="denghuo-sim">
      <header>灯火书架 · 106 个谜</header>
      <div className={"denghuo-row" + (experiment ? " is-exp" : "")}>
        {books.map(([k, no, title]) => {
          const on = value === k;
          return (
            <button
              key={k}
              type="button"
              data-act={k}
              aria-pressed={on}
              className={"denghuo-spine" + (on ? " is-on" : "")}
              onClick={() => act(k)}
            >
              <small>{no}</small>
              <span>{title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
