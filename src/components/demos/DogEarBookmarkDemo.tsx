"use client";
import React, { useRef, useState } from "react";

export function DogEarBookmarkDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 440,
  fold = 19,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  fold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "obsidian";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [saved, setSaved] = useState(false);
  const [peek, setPeek] = useState(false);
  const [dragRatio, setDragRatio] = useState<number | null>(null);
  const dragStart = useRef<{ x: number; y: number; wasSaved: boolean } | null>(
    null,
  );

  const ratio = dragRatio !== null ? dragRatio : saved ? 1 : peek ? 0.36 : 0;
  const corner = ratio * fold;

  return (
    <div
      className="rm-de2"
      data-craft="dog-ear-bookmark"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--de2-ms": dragRatio !== null ? "0ms" : ms + "ms",
          "--de2-fold": corner.toFixed(2) + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-de2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-de2[data-dark="true"],[data-theme="dark"] .rm-de2{background:#111112;color:#F4F4F5}
        .rm-de2 *{box-sizing:border-box}
        .de2-wrap{position:relative;width:50cqw;height:59cqw;filter:drop-shadow(0 2.2cqw 4.2cqw rgba(0,0,0,.11)) drop-shadow(0 .3cqw .9cqw rgba(0,0,0,.04))}
        :is(.rm-de2[data-dark="true"],[data-theme="dark"] .rm-de2) .de2-wrap{filter:drop-shadow(0 2.4cqw 5cqw rgba(0,0,0,.55))}
        .de2-leaf{position:absolute;inset:0;border-radius:2.8cqw;background:#FFFFFF;padding:5cqw 5.2cqw 4.2cqw;display:flex;flex-direction:column;justify-content:space-between;clip-path:polygon(0 0,calc(100% - var(--de2-fold)) 0,100% var(--de2-fold),100% 100%,0 100%);transition:clip-path var(--de2-ms) var(--settle)}
        :is(.rm-de2[data-dark="true"],[data-theme="dark"] .rm-de2) .de2-leaf{background:#1E1E20;border-color:rgba(255,255,255,.07)}
        .de2-leaf::before{content:"";position:absolute;inset:0 auto 0 0;width:4cqw;border-radius:2.8cqw 0 0 2.8cqw;background:linear-gradient(90deg,rgba(0,0,0,.035),transparent);pointer-events:none}
        :is(.rm-de2[data-dark="true"],[data-theme="dark"] .rm-de2) .de2-leaf::before{background:linear-gradient(90deg,rgba(0,0,0,.22),transparent)}
        .de2-head{display:flex;justify-content:space-between;font-size:2.21cqw;letter-spacing:.08em;color:var(--sub);font-weight:560}
        .de2-title{font-family:Georgia,"Songti SC",serif;font-size:4.8cqw;font-weight:600;line-height:1.15;letter-spacing:-.02em;margin-top:2.4cqw}
        .de2-lines{display:flex;flex-direction:column;gap:1.7cqw;margin:3.2cqw 0 auto}
        .de2-line{height:.82cqw;border-radius:99px;background:#E4E4E7}
        :is(.rm-de2[data-dark="true"],[data-theme="dark"] .rm-de2) .de2-line{background:#323236}
        .de2-foot{display:flex;justify-content:space-between;align-items:center;font-size:2.31cqw;color:var(--sub);padding-top:1.4cqw}
        .de2-mark{display:flex;align-items:center;gap:.8cqw;font-weight:600;transition:color 220ms ease}
        .de2-mark i{width:.85cqw;height:.85cqw;border-radius:50%;background:#E0311F;opacity:0;transform:scale(.4);transition:opacity 200ms ease,transform 280ms cubic-bezier(.34,1.45,.64,1)}
        .de2-mark.is-on{color:#18181B}
        .rm-de2[data-dark="true"] .de2-mark.is-on{color:#F4F4F5}
        .de2-mark.is-on i{opacity:1;transform:scale(1)}
        .de2-shadow{position:absolute;top:0;right:0;width:calc(var(--de2-fold) + 2.6cqw);height:calc(var(--de2-fold) + 2.6cqw);pointer-events:none;background:radial-gradient(circle at 38% 62%,rgba(0,0,0,.18),transparent 62%);opacity:0;transition:width var(--de2-ms) var(--settle),height var(--de2-ms) var(--settle),opacity 200ms ease}
        .de2-shadow.is-on{opacity:1}
        .de2-flap{position:absolute;top:0;right:0;width:var(--de2-fold);height:var(--de2-fold);pointer-events:none;border-radius:0 0 0 1.4cqw;background:linear-gradient(225deg,transparent 49.5%,#FAFAFB 50%,#EBEBEF 66%,#D4D4D8 100%);box-shadow:-.5cqw .7cqw 1.4cqw rgba(0,0,0,.14);transition:width var(--de2-ms) var(--settle),height var(--de2-ms) var(--settle)}
        .rm-de2[data-dark="true"] .de2-flap{background:linear-gradient(225deg,transparent 49.5%,#3A3A3E 50%,#2A2A2E 68%,#18181A 100%);box-shadow:-.5cqw .7cqw 1.6cqw rgba(0,0,0,.45)}
        .de2-hotspot{appearance:none;border:0;background:transparent;position:absolute;top:0;right:0;width:28cqw;height:28cqw;cursor:grab;touch-action:none;z-index:10;padding:0;border-radius:0 2.8cqw 0 4cqw}
        .de2-hotspot:active{cursor:grabbing}
        .de2-hotspot:focus-visible{outline:2px solid #18181B;outline-offset:-3px}
        .rm-de2[data-dark="true"] .de2-hotspot:focus-visible{outline-color:#F4F4F5}
        @media(prefers-reduced-motion:reduce){.rm-de2 *{transition:none!important}}
      `}</style>

      <div className="de2-wrap">
        <div className="de2-leaf">
          <div>
            <div className="de2-head">
              <span>{cn ? "04 · 留白" : "04 · SPACE"}</span>
              <span>№ 42</span>
            </div>
            <div className="de2-title">{cn ? "折角书签" : "Folded Leaf"}</div>
          </div>

          <div className="de2-lines" aria-hidden>
            <i className="de2-line" style={{ width: "88%" }} />
            <i className="de2-line" style={{ width: "100%" }} />
            <i className="de2-line" style={{ width: "82%" }} />
            <i className="de2-line" style={{ width: "94%" }} />
            <i className="de2-line" style={{ width: "64%" }} />
            <i
              className="de2-line"
              style={{ width: "90%", marginTop: "1.4cqw" }}
            />
            <i className="de2-line" style={{ width: "96%" }} />
            <i className="de2-line" style={{ width: "74%" }} />
          </div>

          <div className="de2-foot">
            <span>{cn ? "瑞士排版笔记" : "Type Notes"}</span>
            <span
              className={saved ? "de2-mark is-on" : "de2-mark"}
              aria-live="polite"
            >
              <i aria-hidden />
              {saved ? "P.42" : "42"}
            </span>
          </div>
        </div>

        <div
          className={corner > 0.2 ? "de2-shadow is-on" : "de2-shadow"}
          aria-hidden
        />
        <div className="de2-flap" aria-hidden />

        <button
          type="button"
          className="de2-hotspot"
          aria-pressed={saved}
          aria-label={
            saved
              ? cn
                ? "抚平书角取消书签"
                : "Smooth corner to unbookmark"
              : cn
                ? "折下右上书角添加书签"
                : "Fold top-right corner to bookmark"
          }
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPeek(true);
          }}
          onPointerLeave={() => {
            if (dragRatio === null) setPeek(false);
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            dragStart.current = { x: e.clientX, y: e.clientY, wasSaved: saved };
          }}
          onPointerMove={(e) => {
            const s = dragStart.current;
            if (!s) return;
            const dx = s.x - e.clientX;
            const dy = e.clientY - s.y;
            const dist = (dx + dy) * 0.707;
            if (Math.abs(dist) > 4) {
              const span = Math.max(70, e.currentTarget.offsetWidth * 0.85);
              const next = s.wasSaved
                ? Math.max(0, Math.min(1, 1 + dist / span))
                : Math.max(0, Math.min(1, dist / span));
              setDragRatio(next);
            }
          }}
          onPointerUp={(e) => {
            const s = dragStart.current;
            dragStart.current = null;
            if (!s) return;
            const moved = Math.hypot(e.clientX - s.x, e.clientY - s.y);
            if (moved < 6) {
              setSaved(!s.wasSaved);
            } else if (dragRatio !== null) {
              setSaved(dragRatio >= 0.42);
            }
            setDragRatio(null);
            setPeek(false);
          }}
          onPointerCancel={() => {
            dragStart.current = null;
            setDragRatio(null);
            setPeek(false);
          }}
          onClick={(e) => {
            if (!e.detail) setSaved((v) => !v);
          }}
        />
      </div>
    </div>
  );
}
