"use client";
import Link from "next/link";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type Anchor,
  blocks,
  capturePosition,
  restorePosition,
  revealLine,
  blockAt,
} from "./position";
import { TabLine } from "@/components/ui/TabLine";
import { useInspector } from "@/components/detail/Inspector";
import { usePreferences } from "@/lib/preferences";
import { ReadingTrial } from "./ReadingTrial";
import { Playback } from "./Playback";
import { motionCSS } from "./motion";
import { priorEdition } from "./editions";
import { hasSample, recipes } from "./catalog";
import { compile, Document, Copy, type Photo } from "./Document";

type Mode = "read" | "inspect" | "source";
import { Viewer, type Light } from "./Lightbox";
type Note = { text: string; comment: string; offset: number };
const key = "raster-essay-1",
  positionKey = key + "-progress";
// Only upgrade the previous stock essay, including its locally checked tasks.
function upgradeSample(draft: string, current: string) {
  const plain = (value: string) => value.replace(/^- \[[ xX]\]/gm, "- [ ]");
  const withoutRuler = (value: string) => {
    const start = value.indexOf("拖动下面的刻度，"),
      end = value.indexOf("### 从一扇窗开始", start);
    return start >= 0 && end > start
      ? value.slice(0, start) + value.slice(end)
      : value;
  };
  if (
    ![priorEdition, withoutRuler(priorEdition), withoutRuler(current)].some(
      (stock) => plain(stock) === plain(draft),
    )
  )
    return draft;
  const checks = draft.match(/^- \[[ xX]\]/gm) ?? [];
  let i = 0;
  return current.replace(/^- \[[ xX]\]/gm, (token) => checks[i++] ?? token);
}
function flip(text: string, i: number) {
  const lines = text.split("\n");
  lines[i] = lines[i]?.replace(/\[([ xX])\]/, (_, x) =>
    x === " " ? "[x]" : "[ ]",
  );
  return lines.join("\n");
}
// Locate plain text across inline emphasis without joining neighboring paragraphs.
function highlight(root: HTMLElement, term: string, exact = false) {
  const result: Range[] = [];
  if (!term) return result;
  const needle = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(needle, exact ? "gu" : "giu");
  for (const block of blocks(root)) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes: { start: number; end: number; node: Node }[] = [];
    let raw = "";
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (
        node.parentElement?.closest(
          "svg,button:not(.inline-copy button),.katex",
        )
      )
        continue;
      const start = raw.length;
      raw += node.textContent || "";
      if (raw.length > start) nodes.push({ node, start, end: raw.length });
    }
    let cursor = 0;
    for (const entry of raw.matchAll(re)) {
      const at = entry.index!,
        end = at + entry[0].length;
      while (nodes[cursor].end <= at) cursor++;
      const first = nodes[cursor];
      while (nodes[cursor].end < end) cursor++;
      const last = nodes[cursor];
      const r = new Range();
      r.setStart(first.node, at - first.start);
      r.setEnd(last.node, end - last.start);
      result.push(r);
      if (result.length >= 500) return result;
    }
  }
  return result;
}
function draw(name: string, ranges: Range[]) {
  if (typeof Highlight !== "undefined")
    CSS.highlights.set(name, new Highlight(...ranges));
}
function Study({
  zh,
  trialCode,
  typesetCode,
  index,
  open,
}: {
  zh: boolean;
  trialCode: string;
  typesetCode: string;
  index: number;
  open: (photos: Photo[], i: number, trigger: HTMLElement) => void;
}) {
  const [, title, idea, source, slug] = recipes[index];
  const [sample, setSample] = useState<string>(source);
  const inspect = useInspector();
  const preview = useMemo(() => {
    try {
      return compile(sample).html;
    } catch {
      return "<p>请检查样张格式。</p>";
    }
  }, [sample]);
  const [edit, editing] = useState(false);
  const [css, setCSS] = useState(false);
  return (
    <div
      className="study"
      key={index}
      data-kind={hasSample(index) ? "sample" : "action"}
    >
      <h3>{title}</h3>
      <p>{idea}</p>
      {hasSample(index) && (
        <>
          <style>{motionCSS(index, ".example")}</style>
          <Playback index={index} sample={sample} zh={zh}>
            <div
              className="example prose"
              onClick={(e) => {
                const a = (e.target as Element).closest<HTMLAnchorElement>(
                  'a[href^="#example-"]',
                );
                if (!a) return;
                e.preventDefault();
                try {
                  const target = document.getElementById(
                    decodeURIComponent(a.hash.slice(1)),
                  );
                  if (target && e.currentTarget.contains(target)) {
                    target.tabIndex = -1;
                    target.focus({ preventScroll: true });
                    target.scrollIntoView({ block: "nearest" });
                    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
                      target.animate([{ opacity: 0.28 }, { opacity: 1 }], {
                        duration: 480,
                      });
                  }
                } catch {}
              }}
            >
              <Document
                prefix="example-"
                html={preview}
                open={open}
                toggle={(i) => setSample(flip(sample, i))}
              />
            </div>
          </Playback>
          <div className="sample-row code-tabs">
            <button aria-pressed={!css} onClick={() => setCSS(false)}>
              Markdown
            </button>
            <button aria-pressed={css} onClick={() => setCSS(true)}>
              {zh ? "动效 CSS" : "Motion CSS"}
            </button>
            <Copy value={css ? motionCSS(index) : sample} />
          </div>
          {css ? (
            <pre>{motionCSS(index)}</pre>
          ) : edit ? (
            <textarea
              className="study-input"
              aria-label="编辑样张"
              value={sample}
              onChange={(e) => setSample(e.target.value)}
              spellCheck={false}
            />
          ) : (
            <pre>{sample}</pre>
          )}
          {css && (
            <p className="css-tip">
              将样式放在正文样式之后。把 <code>.markdown</code>{" "}
              换成你的文章容器，子元素沿用样张的类名。
            </p>
          )}
          {!css && (
            <div className="try-format">
              <button
                aria-pressed={edit}
                onClick={(e) => {
                  const host = e.currentTarget.closest(".study");
                  if (!edit)
                    requestAnimationFrame(() =>
                      host
                        ?.querySelector<HTMLTextAreaElement>(".study-input")
                        ?.focus({ preventScroll: true }),
                    );
                  editing(!edit);
                }}
              >
                {edit
                  ? zh
                    ? "完成编辑"
                    : "Done editing"
                  : zh
                    ? "改写样张"
                    : "Edit sample"}
              </button>
              {sample !== source && (
                <button onClick={() => setSample(source)}>恢复原样</button>
              )}
            </div>
          )}
        </>
      )}
      {!hasSample(index) && (
        <>
          <section className="motion-proof" aria-label="阅读操作">
            <div className="stage-bed">
              <ReadingTrial
                mode={
                  (["contents", "progress", "find", "note"] as const)[
                    index - 31
                  ]
                }
              />
            </div>
          </section>
          <Copy
            label="复制完整 React 组件"
            value={trialCode.replace(
              /mode\s*=\s*"contents"/,
              'mode="' +
                ["contents", "progress", "find", "note"][index - 31] +
                '"',
            )}
          />
        </>
      )}
      {index === 30 && <Copy label="复制完整 React 组件" value={typesetCode} />}
      {slug && index !== 30 && (
        <button
          className="see"
          aria-haspopup="dialog"
          onClick={(e) => inspect(slug, e.currentTarget)}
        >
          {zh ? "相关案例与代码 ↗" : "Related pattern & code ↗"}
        </button>
      )}
    </div>
  );
}
export default function Reader({
  initial,
  trialCode,
  typesetCode,
}: {
  initial: string;
  trialCode: string;
  typesetCode: string;
}) {
  const { lang } = usePreferences(),
    zh = lang === "zh";
  const [text, write] = useState(initial),
    [mode, modeSet] = useState<Mode>("read"),
    [picked, pick] = useState(0),
    [active, activate] = useState(""),
    [size, scale] = useState(18),
    [wide, widen] = useState(false),
    [popup, show] = useState(""),
    [query, search] = useState(""),
    [count, total] = useState(0),
    [match, to] = useState(0),
    [light, view] = useState<Light | null>(null),
    [notes, store] = useState<Note[]>([]),
    [selection, select] = useState<Note | null>(null),
    [error, warn] = useState(""),
    [ready, init] = useState(false),
    [tip, preview] = useState<{ x: number; y: number; label: string } | null>(
      null,
    );
  const paper = useRef<HTMLElement>(null),
    progress = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null),
    editor = useRef<HTMLTextAreaElement>(null),
    file = useRef<HTMLInputElement>(null),
    topbar = useRef<HTMLDivElement>(null),
    matches = useRef<Range[]>([]),
    previous = useRef<{ text: string; notes: Note[] } | null>(null);
  const [immersive, immerse] = useState(false);
  const [pinned, pin] = useState(false);
  const [compare, comparison] = useState(false);
  const [lens, aim] = useState<{
    index: number;
    y: number;
    x: number;
    block: HTMLElement;
  } | null>(null);
  const fromBlock = useRef<HTMLElement | null>(null);
  const [returning, showReturn] = useState<number | null>(null);
  const [changed, changedSample] = useState(false);
  const solo = mode === "inspect" && !compare;
  useEffect(() => {
    const small = matchMedia("(max-width:800px)");
    const closeComparison = () => {
      if (small.matches && compare) {
        if (held.current) pending.current = held.current;
        comparison(false);
      }
    };
    small.addEventListener("change", closeComparison);
    return () => small.removeEventListener("change", closeComparison);
  }, [compare]);
  function pointAt(el: HTMLElement) {
    if (mode !== "read" || immersive || innerWidth < 1101 || !paper.current)
      return;
    const block = el.closest<HTMLElement>("[data-source-line]");
    const i = el.closest(".essay-cover") ? -1 : identify(el);
    if (
      !block ||
      i < 0 ||
      block.matches(".essay-cover,.author-note") ||
      !hasSample(i)
    ) {
      aim(null);
      return;
    }
    // Keep an inline target while crossing its own paragraph to the margin.
    if (lens?.block === block && i === 6 && lens.index !== 6) return;
    const layout = paper.current.parentElement!.getBoundingClientRect();
    const r = block.getBoundingClientRect();
    const target = el.getBoundingClientRect();
    const x = paper.current.getBoundingClientRect().left - layout.left;
    const y = Math.max(r.top, target.top) - layout.top;
    aim((prev) =>
      prev?.index === i && prev.y === y && prev.x === x
        ? prev
        : { index: i, x, y, block },
    );
  }
  useEffect(() => {
    if (!lens) return;
    const dismiss = () => aim(null);
    window.addEventListener("resize", dismiss);
    return () => window.removeEventListener("resize", dismiss);
  }, [lens]);
  React.useLayoutEffect(() => {
    if (returning === null || mode !== "read") return;
    const root = paper.current;
    const target = fromBlock.current?.isConnected
      ? fromBlock.current
      : root?.querySelector(recipes[returning][0]);
    const block = target?.closest<HTMLElement>("[data-source-line]");
    if (!block || !root) return;
    block.dataset.reprise = "";
    const style = document.createElement("style");
    style.textContent = motionCSS(returning, ".paper").replaceAll(
      ".paper ",
      ".paper :is([data-reprise], [data-reprise] *)",
    );
    document.head.appendChild(style);
    const timer = setTimeout(() => showReturn(null), 1800);
    return () => {
      clearTimeout(timer);
      style.remove();
      delete block.dataset.reprise;
    };
  }, [returning, mode]);
  const parsed = useMemo(() => {
    try {
      return compile(text);
    } catch {
      return {
        headings: [],
        lines: [],
        html: "<p>内容无法解析，请检查源码。</p>",
      };
    }
  }, [text]);
  const toggle = useCallback((i: number) => write((prev) => flip(prev, i)), []);
  const open = useCallback(
    (photos: Photo[], index: number, trigger: HTMLElement) =>
      view({ photos, index, trigger }),
    [],
  );
  const heads = parsed.headings.filter((h) => h.level <= 3);
  function jump(el?: Element | null) {
    if (!el) return;
    aim(null);
    el.scrollIntoView({
      block: "start",
      behavior:
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        Math.abs(el.getBoundingClientRect().top) > innerHeight * 3
          ? "instant"
          : "smooth",
    });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      el.animate([{ opacity: 0.58 }, { opacity: 1 }], { duration: 630 });
  }
  const held = useRef<Anchor | null>(null),
    pending = useRef<Anchor | null>(null);
  const sidebar = useRef<HTMLElement>(null);
  React.useLayoutEffect(() => {
    let line = 0;
    blocks(paper.current!).forEach((el, i) => {
      line = parsed.lines[i] ?? Number(el.dataset.sourceLine ?? line);
      el.dataset.sourceLine = String(line);
    });
  }, [parsed]);
  // A control low on a phone screen can be several blocks below the scroll anchor.
  // Follow that interaction only while its target is still in the reading viewport.
  const used = useRef<{ el: Element; index: number } | null>(null);
  function currentPosition() {
    return mode === "inspect" && (!compare || innerWidth <= 800) && held.current
      ? held.current
      : capturePosition(paper.current!, mode === "source");
  }
  function changeMode(next: Mode) {
    if (next === mode) return;
    if (mode === "inspect" && /^#study-/.test(location.hash))
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    const anchor = currentPosition();
    pending.current = anchor;
    aim(null);
    showReturn(
      mode === "inspect" && next === "read" && hasSample(picked) && changed
        ? picked
        : null,
    );
    if (next !== "inspect") comparison(false);
    if (next === "inspect") {
      held.current = anchor;
      changedSample(false);
      const el = blockAt(paper.current!, anchor.line);
      const i = el?.matches(".essay-cover")
        ? 0
        : el?.matches(".single")
          ? 22
          : el?.matches("ul:has(.task)")
            ? 19
            : el
              ? identify(el)
              : -1;
      const recent = used.current;
      const bounds = recent?.el.getBoundingClientRect();
      const inView =
        mode === "read" &&
        recent &&
        paper.current?.contains(recent.el) &&
        bounds &&
        bounds.bottom > (topbar.current?.getBoundingClientRect().bottom ?? 0) &&
        bounds.top < innerHeight;
      pick(inView ? recent.index : Math.max(0, i));
      pin(!!inView);
      used.current = null;
    }
    show("");
    immerse(false);
    select(null);
    preview(null);
    modeSet(next);
  }
  React.useLayoutEffect(() => {
    const anchor = pending.current;
    if (!anchor) return;
    pending.current = null;
    if (mode === "inspect" && (!compare || innerWidth <= 800))
      window.scrollTo({ top: 0, behavior: "instant" });
    else restorePosition(paper.current!, anchor, mode === "source");
    if (mode === "source" && editor.current)
      revealLine(editor.current, anchor.line);
  }, [mode, compare]);
  React.useLayoutEffect(() => {
    if (mode !== "inspect") return;
    const nav = sidebar.current,
      btn = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !btn) return;
    const r = btn.getBoundingClientRect(),
      box = nav.getBoundingClientRect();
    if (r.left < box.left || r.right > box.right)
      nav.scrollLeft += r.left - box.left - (box.width - r.width) / 2;
    if (r.top < box.top + 38 || r.bottom > box.bottom)
      nav.scrollTop += r.top - box.top - (box.height - r.height) / 2;
  }, [picked, mode]);
  function preserve(run: () => void) {
    const here = currentPosition();
    run();
    requestAnimationFrame(() => {
      if (paper.current && !(innerWidth <= 800 && mode === "inspect"))
        restorePosition(paper.current, here, mode === "source");
    });
  }
  useEffect(() => {
    let y = 0;
    let prior: Anchor | null = null;
    try {
      const data = JSON.parse(localStorage.getItem(key) || "null");
      if (data && typeof data.text === "string") {
        const upgraded = upgradeSample(data.text, initial);
        write(upgraded);
        if (upgraded !== data.text) {
          const anchor = JSON.parse(localStorage.getItem(positionKey) || "0");
          if (anchor && Number.isInteger(anchor.line)) {
            const oldLine = data.text.split("\n")[anchor.line];
            const line = oldLine && upgraded.split("\n").indexOf(oldLine);
            if (typeof line === "number" && line >= 0)
              prior = { ...anchor, line };
          }
        }
        store(data.notes || []);
        scale(data.size || 18);
        widen(!!data.wide);
      }
      const saved = JSON.parse(localStorage.getItem(positionKey) || "0");
      if (typeof saved === "number") y = saved;
      else prior ??= saved;
    } catch {
      warn("本机存储不可用");
    }
    init(true);
    const timer = setTimeout(() => {
      if (!location.hash && prior && window.scrollY === 0 && paper.current)
        restorePosition(paper.current, prior, false);
      else if (!location.hash && y > 0 && window.scrollY === 0)
        window.scrollTo({ top: y, behavior: "instant" });
    }, 120);
    const save = () => {
      try {
        if (paper.current && document.readyState === "complete") {
          const root = paper.current;
          const position =
            root.offsetWidth === 0
              ? held.current
              : capturePosition(root, !!editor.current);
          if (position)
            localStorage.setItem(positionKey, JSON.stringify(position));
        }
      } catch {}
    };
    window.addEventListener("pagehide", save);
    return () => {
      clearTimeout(timer);
      save();
      window.removeEventListener("pagehide", save);
    };
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(key, JSON.stringify({ text, notes, size, wide }));
      } catch {
        warn("草稿无法保存到本机，请下载文件。");
      }
  }, [text, notes, size, wide, ready]);
  useEffect(() => {
    const root = paper.current!;
    const headings = Array.from(root.querySelectorAll<HTMLElement>("h1,h2,h3"));
    function sync() {
      const rect = root.getBoundingClientRect();
      const ratio = Math.max(
        0,
        Math.min(
          1,
          (104 - rect.top) / Math.max(1, rect.height - innerHeight + 115),
        ),
      );
      if (progress.current) {
        progress.current.style.setProperty("--progress", String(ratio));
        progress.current.textContent = Math.round(100 * ratio) + "%";
      }
      let id = headings[0]?.id || "";
      for (const h of headings) {
        if (h.getBoundingClientRect().top > 165) break;
        id = h.id;
      }
      if (
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4 &&
        headings.length
      )
        id = headings[headings.length - 1].id;
      activate(id);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(root);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [parsed, mode]);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!topbar.current?.contains(e.target as Node)) show("");
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector(".sheet")) {
        show("");
        search("");
        select(null);
        preview(null);
        immerse(false);
      }
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    if (popup === "find") input.current?.focus();
    else search("");
  }, [popup]);
  useEffect(() => {
    matches.current = highlight(paper.current!, query.trim());
    total(matches.current.length);
    to(0);
    draw("essay-results", matches.current);
    return () => {
      if (typeof Highlight !== "undefined")
        CSS.highlights.delete("essay-results");
    };
  }, [query, parsed]);
  useEffect(() => {
    const r = matches.current[match];
    draw("essay-current", r ? [r] : []);
    if (r) {
      const el = r.startContainer.parentElement;
      el
        ?.closest(".fold")
        ?.querySelector<HTMLButtonElement>("button[aria-expanded=false]")
        ?.click();
      el?.scrollIntoView({ block: "center" });
    }
    return () => {
      if (typeof Highlight !== "undefined")
        CSS.highlights.delete("essay-current");
    };
  }, [match, query, count]);
  useEffect(() => {
    draw(
      "essay-notes",
      notes.flatMap(
        (n) => highlight(paper.current!, n.text, true)[n.offset] || [],
      ),
    );
    return () => {
      if (typeof Highlight !== "undefined")
        CSS.highlights.delete("essay-notes");
    };
  }, [notes, parsed]);
  function choose(i: number) {
    pick(i);
    preview(null);
    const pane = topbar.current?.parentElement?.querySelector(".reader-study");
    if (pane) pane.scrollTop = 0;
    if (location.hash !== "#study-" + (i + 1))
      history.replaceState(history.state, "", "#study-" + (i + 1));
    fromBlock.current = null;
    changedSample(true);
    if (!compare || innerWidth <= 800) {
      const target = paper.current
        ?.querySelector(recipes[i][0])
        ?.closest<HTMLElement>("[data-source-line]");
      if (target)
        held.current = {
          line: Number(target.dataset.sourceLine),
          offset: 8,
          start: i === 0,
        };
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const el = paper.current?.querySelector(recipes[i][0]);
    if (el && !el.closest(".essay-cover"))
      jump(el.closest("[data-source-line]") || el);
    else if (i === 0) window.scrollTo({ top: 0 });
  }
  useEffect(() => {
    if (!ready) return;
    let frame = 0;
    const readHash = () => {
      cancelAnimationFrame(frame);
      const m = location.hash.match(/^#study-(\d+)$/);
      if (m && recipes[Number(m[1]) - 1]) {
        const i = Number(m[1]) - 1;
        pin(true);
        aim(null);
        comparison(false);
        immerse(false);
        modeSet("inspect");
        pick(i);
        frame = requestAnimationFrame(() => choose(i));
      } else if (
        location.hash.length > 1 &&
        !location.hash.startsWith("#case-")
      ) {
        frame = requestAnimationFrame(() => {
          try {
            const id = decodeURIComponent(location.hash.slice(1));
            const legacy = id.match(/^h-(\d+)$/);
            const node = legacy
              ? paper.current?.querySelectorAll("h1,h2,h3,h4")[
                  Number(legacy[1]) - 1
                ]
              : document.getElementById(id.replace(/^sec-/, "md-"));
            if (node && paper.current?.contains(node)) jump(node);
          } catch {}
        });
      }
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readHash);
    };
  }, [ready]);
  function replace(value: string) {
    previous.current = { text, notes };
    write(value.replace(/\r\n?/g, "\n"));
    store([]);
    warn("");
    window.scrollTo(0, 0);
  }
  function download() {
    const href = URL.createObjectURL(
      new Blob([text], { type: "text/markdown;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = href;
    a.download = (heads[0]?.title || "Raster") + ".md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 2000);
  }
  function peek(el: HTMLElement) {
    const link = el.closest("a");
    if (!link) return;
    let label = link.dataset.target || "";
    if (link.hash && !label)
      try {
        label =
          document
            .getElementById(decodeURIComponent(link.hash.slice(1)))
            ?.textContent?.replace("↩︎", "") || "";
      } catch {}
    const r = link.getBoundingClientRect();
    if (label)
      preview({
        x: Math.max(12, Math.min(innerWidth - 280, r.left)),
        y: r.bottom + 8,
        label: label.slice(0, 96),
      });
  }
  function identify(el: HTMLElement) {
    for (let i = 35; i < recipes.length; i++) {
      if (el.closest(recipes[i][0])) return i;
    }
    const target =
      el.closest(
        ".typeset,.inline-copy,.footnote-ref,.strip,.task,.patch,.md-table,.flow,.fold,.snippet,.equation,blockquote,li ul",
      ) || el;
    for (const node of [target, ...ancestors(target)]) {
      const i = recipes.findIndex((r) => node.matches(r[0]));
      if (i >= 0) return i;
    }
    return -1;
  }
  function ancestors(el: Element) {
    const list: Element[] = [];
    while (el.parentElement && el !== paper.current) {
      el = el.parentElement;
      list.push(el);
    }
    return list;
  }
  function capture() {
    const s = window.getSelection();
    if (!s || s.isCollapsed || !s.rangeCount) return;
    const r = s.getRangeAt(0),
      value = s.toString();
    if (!value.trim() || value.length > 250) return;
    const loc = highlight(paper.current!, value, true).findIndex(
      (n) =>
        n.startContainer === r.startContainer &&
        n.startOffset === r.startOffset,
    );
    if (loc >= 0) select({ text: value, comment: "", offset: loc });
  }
  function saveNote() {
    if (!selection) return;
    store([
      ...notes.filter(
        (n) => n.text !== selection.text || n.offset !== selection.offset,
      ),
      selection,
    ]);
    select(null);
    window.getSelection()?.removeAllRanges();
  }
  const advance = (d: number) => {
    if (count) to((match + d + count) % count);
  };
  const button = (kind: string, label: string) => (
    <button
      aria-expanded={popup === kind}
      onClick={() => show(popup === kind ? "" : kind)}
    >
      {label}
    </button>
  );
  function syncSource(el: HTMLTextAreaElement) {
    const number = el.value.slice(0, el.selectionStart).split("\n").length - 1;
    requestAnimationFrame(() => {
      const nodes = Array.from(
        paper.current?.querySelectorAll<HTMLElement>("[data-source-line]") ||
          [],
      );
      const block = nodes
        .reverse()
        .find((n) => Number(n.dataset.sourceLine) <= number);
      if (!block) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      const r = block.getBoundingClientRect(),
        limit = window.innerWidth <= 800 ? innerHeight * 0.36 + 70 : 86;
      if (r.top < limit || r.top > innerHeight - 95)
        window.scrollBy({ top: r.top - limit, behavior: "instant" });
    });
  }
  const contents = (
    <>
      {heads.map((h) => (
        <button
          key={h.id}
          data-level={h.level}
          aria-current={active === h.id ? "location" : undefined}
          onClick={() => {
            show("");
            jump(document.getElementById(h.id));
          }}
        >
          {h.title}
        </button>
      ))}
    </>
  );
  const groups: Record<number, string> = {
    0: "标题与正文",
    7: "行内文字",
    14: "段落与结构",
    22: "图像与链接",
    25: "代码与公式",
    31: "阅读操作",
    35: "提示块",
    40: "结构与注释",
    44: "公式与代码",
    47: "排字与引用",
  };
  const list = (
    <>
      {recipes.map((r, i) => (
        <button
          key={i}
          data-group={groups[i]}
          aria-current={picked === i ? "true" : undefined}
          onClick={() => {
            pin(true);
            show("");
            choose(i);
          }}
        >
          <small>{String(i + 1).padStart(2, "0")}</small>
          {r[1]}
        </button>
      ))}
    </>
  );
  return (
    <main
      className={
        "reader mode-" +
        mode +
        (wide ? " wide-text" : "") +
        (solo ? " solo" : "") +
        (immersive ? " immersive" : "")
      }
      style={{ "--type": size + "px" } as React.CSSProperties}
    >
      <div className="reader-tools" ref={topbar}>
        <div className="issue">
          <Link href="/topics" className="issue-back" prefetch={false}>
            ← {zh ? "专题" : "Topics"}
          </Link>
          <span className="issue-sep">01</span> Markdown
        </div>
        <TabLine<Mode>
          size="md"
          value={mode}
          ariaLabel="专题视图"
          onChange={(m) => {
            changeMode(m);
          }}
          options={[
            { value: "read", label: zh ? "阅读" : "Read" },
            { value: "inspect", label: zh ? "拆解" : "Explore" },
            { value: "source", label: zh ? "源码" : "Source" },
          ]}
        />
        <div className="reader-actions">
          {mode === "inspect" && (
            <span className="phone-toc">{button("samples", zh ? "全部样张" : "All studies")}</span>
          )}
          {mode !== "inspect" && (
            <span className="phone-toc">
              {button("toc", zh ? "目录" : "Index")}
            </span>
          )}
          {mode === "read" && (
            <button
              className="focus-reader"
              aria-pressed={immersive}
              aria-label={
                zh
                  ? immersive
                    ? "退出沉浸阅读"
                    : "沉浸阅读"
                  : immersive
                    ? "Exit focus mode"
                    : "Focus reading"
              }
              onClick={() => {
                show("");
                preserve(() => immerse(!immersive));
              }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  d={
                    immersive
                      ? "M1 6H6V1M12 1V6H17M1 12H6V17M12 17V12H17"
                      : "M2 7V2H7M11 2H16V7M2 11V16H7M11 16H16V11"
                  }
                />
              </svg>
            </button>
          )}
          {mode === "inspect" && (
            <button
              className="compare"
              aria-pressed={compare}
              onClick={() => {
                const anchor = currentPosition();
                held.current = anchor;
                pending.current = anchor;
                comparison(!compare);
                pin(true);
                show("");
              }}
            >
              {compare
                ? zh
                  ? "放大样张"
                  : "Enlarge sample"
                : zh
                  ? "对照正文"
                  : "Compare with text"}
            </button>
          )}
          <span className="reading-buttons">
            {button("find", zh ? "查找" : "Find")}
            {button("type", zh ? "排版" : "Type")}
          </span>
          <button onClick={() => file.current?.click()}>
            {zh ? "导入" : "Import"} ↑
          </button>
          <Link href="/topics/photography" className="next-issue-link" prefetch={false}>
            {zh ? "光与影" : "Photo"} →
          </Link>
          <input
            ref={file}
            type="file"
            hidden
            accept=".md,.markdown,.txt"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              if (f.size > 500000 || !/[.](md|markdown|txt)$/i.test(f.name)) {
                warn("请选择 500 KB 以内的 Markdown 或 TXT 文件");
                return;
              }
              try {
                replace(await f.text());
                modeSet("source");
              } catch {
                warn("文件无法读取");
              }
            }}
          />
        </div>
        {popup && (
          <div className={"reader-pop " + popup}>
            {popup === "samples" && list}
            {popup === "toc" && (
              <>
                {contents}
                {notes.map((n, i) => (
                  <div key={i} className="note">
                    <button
                      onClick={() => {
                        show("");
                        jump(
                          highlight(paper.current!, n.text, true)[n.offset]
                            ?.startContainer.parentElement,
                        );
                      }}
                    >
                      {n.comment || n.text}
                    </button>
                    <button
                      aria-label="删除标注"
                      onClick={() => store(notes.filter((_, j) => i !== j))}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </>
            )}
            {popup === "type" && (
              <>
                <button
                  disabled={size <= 15}
                  onClick={() => preserve(() => scale(size - 1))}
                  aria-label="减小字号"
                >
                  A−
                </button>
                {size} px
                <button
                  aria-label="增大字号"
                  disabled={size >= 24}
                  onClick={() => preserve(() => scale(size + 1))}
                >
                  A＋
                </button>
                <button
                  aria-pressed={wide}
                  onClick={() => preserve(() => widen(!wide))}
                >
                  {wide ? "标准行宽" : "加宽正文"}
                </button>
              </>
            )}
            {popup === "find" && (
              <>
                <input
                  className="md-find"
                  ref={input}
                  placeholder="查找正文"
                  aria-label="查找正文"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing)
                      advance(e.shiftKey ? -1 : 1);
                  }}
                />
                <span aria-live="polite">
                  {count ? match + 1 : 0}/{count}
                </span>
                <button
                  aria-label="上一处"
                  disabled={!count}
                  onClick={() => advance(-1)}
                >
                  ↑
                </button>
                <button
                  aria-label="下一处"
                  disabled={!count}
                  onClick={() => advance(1)}
                >
                  ↓
                </button>
              </>
            )}
          </div>
        )}
      </div>
      {error && (
        <div role="alert">
          {error} <button onClick={() => warn("")}>关闭</button>
        </div>
      )}
      <div className="reader-layout" onMouseLeave={() => aim(null)}>
        {mode === "read" && !immersive && lens && (
          <button
            className="study-lens"
            style={{ top: lens.y, left: lens.x }}
            onClick={() => {
              const idx = lens.index;
              fromBlock.current = lens.block;
              changeMode("inspect");
              pick(idx);
              pin(true);
              changedSample(true);
              history.replaceState(history.state, "", "#study-" + (idx + 1));
            }}
            aria-label={"拆解" + recipes[lens.index][1]}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden
            >
              <path d="M3 1.5 14 8 3 14.5Z" />
            </svg>
            {recipes[lens.index][1]}
          </button>
        )}
        {mode === "source" ? (
          <aside className="md-editor">
            <div>
              <Copy value={text} label={zh ? "复制全文" : "Copy all"} />
              <button onClick={download}>
                {zh ? "下载 .md" : "Download .md"}
              </button>
              <a href="/kits/markdown.zip" download>
                {zh ? "完整项目 ↓" : "Project ↓"}
              </a>
              <button onClick={() => replace(initial)}>示例</button>
              {previous.current && (
                <button
                  onClick={() => {
                    const v = previous.current!;
                    previous.current = null;
                    write(v.text);
                    store(v.notes);
                  }}
                >
                  撤回替换
                </button>
              )}
            </div>
            <textarea
              aria-label="Markdown 源码"
              ref={editor}
              onClick={(e) => syncSource(e.currentTarget)}
              onKeyUp={(e) => {
                if (!e.nativeEvent.isComposing) syncSource(e.currentTarget);
              }}
              spellCheck={false}
              value={text}
              onChange={(e) => write(e.target.value)}
            />
          </aside>
        ) : (
          <nav
            ref={sidebar}
            className="reader-nav"
            aria-label={
              zh
                ? mode === "read"
                  ? "文章目录"
                  : "组件目录"
                : mode === "read"
                  ? "Contents"
                  : "Studies"
            }
          >
            <div>
              {zh
                ? mode === "read"
                  ? "文章目录"
                  : "动效目录"
                : mode === "read"
                  ? "Contents"
                  : "Studies"}
              {mode === "read" ? (
                <span ref={progress} className="reader-progress" />
              ) : (
                <span className="sample-count">
                  {picked + 1} / {recipes.length}
                </span>
              )}
            </div>
            {mode === "read" ? contents : list}
            {mode === "read" && notes.length > 0 && (
              <>
                <div>我的批注</div>
                {notes.map((n, i) => (
                  <div key={i} className="note">
                    <button
                      onClick={() =>
                        jump(
                          highlight(paper.current!, n.text, true)[n.offset]
                            ?.startContainer.parentElement,
                        )
                      }
                    >
                      {n.comment || n.text}
                    </button>
                    <button
                      aria-label="删除标注"
                      onClick={() => store(notes.filter((_, j) => i !== j))}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </>
            )}
          </nav>
        )}
        {mode === "inspect" && (
          <aside className="reader-study" aria-label="组件拆解">
            <div className="plate-switch">
              <span>
                {String(picked + 1).padStart(2, "0")} / {recipes.length}
              </span>
              <button
                className="back-to-pass"
                onClick={() => changeMode("read")}
              >
                {zh ? "回到正文 ↗" : "Back to article ↗"}
              </button>
              <button
                aria-label="上一个样张"
                disabled={picked === 0}
                onClick={() => {
                  pin(true);
                  choose(picked - 1);
                }}
              >
                ←
              </button>
              <button
                aria-label="下一个样张"
                disabled={picked === recipes.length - 1}
                onClick={() => {
                  pin(true);
                  choose(picked + 1);
                }}
              >
                →
              </button>
            </div>
            <button
              className="lock-study"
              aria-pressed={pinned}
              onClick={() => pin(!pinned)}
            >
              {pinned ? "已锁定 · 恢复跟随" : "跟随正文 · 锁定"}
            </button>
            <Study
              zh={zh}
              trialCode={trialCode}
              typesetCode={typesetCode}
              key={picked}
              index={picked}
              open={open}
            />
          </aside>
        )}
        <article
          ref={paper}
          className="prose paper"
          lang="zh"
          onClickCapture={(e) => {
            if (mode !== "read") return;
            const el = (e.target as Element).closest<HTMLElement>(
              "button, [role=checkbox], summary",
            );
            const index = el ? identify(el) : -1;
            used.current = el && index >= 0 ? { el, index } : null;
          }}
          onPointerUp={() => setTimeout(capture, 10)}
          onKeyUp={capture}
          onMouseOver={(e) => {
            const el = e.target as HTMLElement;
            pointAt(el);
            peek(el);
            if (mode === "inspect" && !pinned) {
              const i = identify(el);
              if (i >= 0 && !el.closest("button")) pick(i);
            }
          }}
          onMouseOut={(e) => {
            preview(null);
            if (
              e.relatedTarget instanceof Element &&
              e.relatedTarget.closest(".reader-nav,.reader-tools")
            )
              aim(null);
          }}
          onFocus={(e) => peek(e.target)}
          onBlur={() => preview(null)}
          onClick={(e) => {
            const el = e.target as HTMLElement;
            if (mode === "inspect") {
              const i = identify(el);
              if (i >= 0) {
                pick(i);
                pin(true);
              }
            }
            preview(null);
            const a = el.closest("a");
            if (a?.getAttribute("href")?.startsWith("#")) {
              try {
                const id = decodeURIComponent(a.hash.slice(1));
                const legacy = id.match(/^h-(\d+)$/);
                const node = legacy
                  ? paper.current?.querySelectorAll<HTMLElement>("h1,h2,h3,h4")[
                      Number(legacy[1]) - 1
                    ]
                  : document.getElementById(id);
                if (node) {
                  e.preventDefault();
                  node.tabIndex = -1;
                  node.focus({ preventScroll: true });
                  jump(node);
                }
              } catch {}
            }
          }}
        >
          <Document html={parsed.html} toggle={toggle} open={open} />
        </article>
      </div>
      {tip && (
        <div
          className="reader-peek"
          style={{
            left: tip.x,
            top: Math.min(tip.y, window.innerHeight - 125),
          }}
        >
          {tip.label}
        </div>
      )}
      {selection && (
        <div className="md-selection">
          <input
            aria-label="批注内容"
            placeholder="写下批注（可选）"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) saveNote();
            }}
            value={selection.comment}
            onChange={(e) => select({ ...selection, comment: e.target.value })}
          />
          <button onClick={saveNote}>
            {selection.comment ? "保存" : "高亮"}
          </button>
          <button aria-label="关闭标注" onClick={() => select(null)}>
            ×
          </button>
        </div>
      )}
      {light && (
        <Viewer
          light={light}
          set={view}
          close={() => {
            view(null);
            light.trigger?.focus({ preventScroll: true });
          }}
        />
      )}
    </main>
  );
}
