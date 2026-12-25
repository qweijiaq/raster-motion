"use client";
import React, { useState } from "react";
export function SearchShortcutBarDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  width = 72,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [open, set] = useState(false),
    [query, type] = useState(""),
    [active, select] = useState(0);
  const input = React.useRef<HTMLInputElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null);
  const list = React.useId();
  const choices = cn
    ? ["时间滚筒", "扇形色卡", "控件动效", "图表动效"]
    : ["Time wheel", "Swatches", "Motion controls", "Motion charts"];
  const matches = choices.filter((s) =>
    s.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function close() {
    set(false);
    select(0);
    trigger.current?.focus({ preventScroll: true });
  }
  function expand(e: React.MouseEvent<HTMLButtonElement>) {
    set(true);
    type("");
    select(0);
    if (e.isTrusted && !e.currentTarget.closest(".guide-preview,[inert]"))
      input.current?.focus({ preventScroll: true });
  }
  return (
    <div
      data-craft="search-shortcut-bar"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.lightfind{position:relative;width:44cqw;height:11cqw;background:var(--paper);box-shadow:var(--lift-shadow);border-radius:2.4cqw;transition:width var(--tempo) var(--settle),translate var(--tempo) var(--settle)}.lightfind[data-open=true]{width:var(--full);translate:0 -17cqw;border-radius:2.4cqw 2.4cqw 0 0}.lightfind .findtrigger,.lightfind .findentry{position:absolute;inset:0;width:100%;height:100%;border:0;background:none;display:flex;align-items:center;text-align:left;justify-content:space-between;padding:0 4cqw;font-size:3.5cqw;color:var(--ink);font-weight:510;caret-color:var(--accent)}.findtrigger kbd{font:3cqw ui-monospace,monospace;color:var(--sub)}.lightfind [aria-hidden=true]{pointer-events:none;opacity:0}.findmatches{position:absolute;inset:98% 0 auto;background:var(--paper);padding:0 2cqw 2cqw;border-radius:0 0 2.4cqw 2.4cqw;font-size:3.3cqw;animation:wave-step var(--tempo) var(--settle) both}.findmatches div{cursor:pointer;padding:1.8cqw 2cqw;border-radius:1.6cqw}.findmatches [aria-selected=true]{background:var(--tone)}.lightfind .findentry:focus-visible{background-image:none!important;text-decoration:none!important}`}</style>

      <div
        className="lightfind"
        data-open={open}
        style={{ "--full": width + "cqw" } as React.CSSProperties}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (
            !open &&
            !e.metaKey &&
            !e.ctrlKey &&
            e.key.toLowerCase() === "k"
          ) {
            e.preventDefault();
            e.stopPropagation();
            set(true);
            input.current?.focus();
            return;
          }
          if (!open) return;
          e.stopPropagation();
          if (e.key === "Escape") {
            e.preventDefault();
            close();
          }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (matches.length)
              select(
                (active + (e.key === "ArrowDown" ? 1 : -1) + matches.length) %
                  matches.length,
              );
          }
          if (e.key === "Enter" && matches[active]) {
            e.preventDefault();
            type(matches[active]);
            close();
          }
        }}
      >
        <button
          className="findtrigger"
          aria-keyshortcuts="K"
          ref={trigger}
          type="button"
          onClick={expand}
          tabIndex={open ? -1 : 0}
          aria-hidden={open}
          aria-expanded={open}
        >
          <span>{query || (cn ? "搜索组件" : "Search")}</span>
          <kbd>K</kbd>
        </button>
        <input
          className="findentry"
          ref={input}
          role="combobox"
          aria-expanded={open}
          aria-controls={list}
          aria-activedescendant={
            open && matches[active] ? list + active : undefined
          }
          aria-label={cn ? "搜索组件" : "Search components"}
          placeholder={cn ? "输入关键词" : "Filter studies"}
          value={query}
          tabIndex={open ? 0 : -1}
          aria-hidden={!open}
          onChange={(e) => {
            type(e.target.value);
            select(0);
          }}
          onBlur={() => {
            set(false);
            select(0);
          }}
        />
        {open && (
          <div id={list} className="findmatches" role="listbox">
            {matches.map((item, i) => (
              <div
                key={item}
                id={list + i}
                role="option"
                aria-selected={active === i}
                onPointerMove={() => select(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => {
                  type(item);
                  close();
                }}
              >
                {item}
              </div>
            ))}
            {!matches.length && <div>{cn ? "没有匹配项" : "No matches"}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
