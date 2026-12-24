"use client";
import { useEffect, useRef, useState } from "react";
import type { ExampleProps } from "./Controls";
import "./FeedbackLab.css";

export default function FeedbackLab({ onStudy }: ExampleProps) {
  // 1. Button state machine
  const [btnState, setBtnState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  // 2. Undo toast stack
  const [toasts, setToasts] = useState<number[]>([1]);
  const nextId = useRef(2);
  // 3. Skeleton handoff
  const [loadingCard, setLoadingCard] = useState(false);
  // 4. Hold-to-confirm ring
  const [hold, setHold] = useState(0);
  const [sealed, setSealed] = useState(false);
  const holding = useRef(false);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setHold((h) => {
        if (sealed) return 1;
        if (holding.current) {
          const next = Math.min(1, h + dt * 1.15);
          if (next >= 1) {
            setSealed(true);
            onStudy?.(3);
          }
          return next;
        }
        return Math.max(0, h - dt * 2.2);
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [sealed, onStudy]);

  function runSubmit(shouldFail = false) {
    setBtnState("loading");
    onStudy?.(shouldFail ? 4 : 0);
    window.setTimeout(() => {
      setBtnState(shouldFail ? "err" : "ok");
      window.setTimeout(() => setBtnState("idle"), 1600);
    }, 650);
  }

  function pushToast() {
    onStudy?.(1);
    const id = nextId.current++;
    setToasts((prev) => [id, ...prev].slice(0, 3));
  }

  function reloadSkeleton() {
    onStudy?.(2);
    setLoadingCard(true);
    window.setTimeout(() => setLoadingCard(false), 900);
  }

  const ringOffset = 1 - hold;

  return (
    <section className="feedback-lab">
      <div className="fb-card">
        <small>01 · 按钮四态机</small>
        <h3>固定宽度无缝切换</h3>
        <div className="fb-actions">
          <button
            type="button"
            className={"fb-submit is-" + btnState}
            disabled={btnState === "loading"}
            onClick={() => runSubmit(false)}
          >
            {btnState === "idle" && "提交保存"}
            {btnState === "loading" && "保存中…"}
            {btnState === "ok" && "已保存 ✓"}
            {btnState === "err" && "重试 ×"}
          </button>
          <button
            type="button"
            className="fb-ghost"
            onClick={() => runSubmit(true)}
          >
            模拟失败
          </button>
        </div>
      </div>

      <div className="fb-card">
        <small>02 · 可撤销通知栈</small>
        <h3>入栈补位与倒计时</h3>
        <button type="button" className="fb-ghost" onClick={pushToast}>
          归档一条记录
        </button>
        <div className="fb-toasts">
          {toasts.map((id) => (
            <div key={id} className="fb-toast">
              <span>记录 #{id} 已归档</span>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((x) => x !== id))}
              >
                撤销
              </button>
              <i aria-hidden />
            </div>
          ))}
        </div>
      </div>

      <div className="fb-card">
        <small>03 · 骨架屏交接</small>
        <h3>等高淡入零抖动</h3>
        <div className="fb-skel-box">
          {loadingCard ? (
            <div className="fb-skel" aria-hidden>
              <span className="w70" />
              <span className="w100" />
              <span className="w55" />
            </div>
          ) : (
            <div className="fb-real">
              <strong>排版校样已完成</strong>
              <p>骨架屏与真实内容保持完全相同的高度，交接无跳动。</p>
            </div>
          )}
        </div>
        <button type="button" className="fb-ghost" onClick={reloadSkeleton}>
          重播加载交接
        </button>
      </div>

      <div className="fb-card">
        <small>04 · 长按环形确认</small>
        <h3>松手回退防误触</h3>
        <div className="fb-hold-row">
          <button
            type="button"
            className={"fb-hold-btn" + (sealed ? " is-done" : "")}
            onPointerDown={() => {
              if (!sealed) holding.current = true;
            }}
            onPointerUp={() => {
              holding.current = false;
            }}
            onPointerLeave={() => {
              holding.current = false;
            }}
            onClick={() => {
              if (sealed) {
                setSealed(false);
                setHold(0);
              }
            }}
          >
            <svg viewBox="0 0 60 60" aria-hidden>
              <circle cx="30" cy="30" r="26" fill="none" stroke="currentColor" opacity=".18" strokeWidth="4" />
              <circle
                cx="30"
                cy="30"
                r="26"
                fill="none"
                stroke="#E0311F"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={ringOffset}
                transform="rotate(-90 30 30)"
              />
            </svg>
            <span>{sealed ? "已确认" : "按住"}</span>
          </button>
          <p className="fb-hint">
            {sealed ? "点击圆环可重置演示" : "按住约 1 秒充满红环完成确认"}
          </p>
        </div>
      </div>
    </section>
  );
}
