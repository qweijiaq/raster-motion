"use client";
import { useEffect, useState } from "react";

export type ToastPayload = {
  text: string;
  undoLabel?: string;
  onUndo?: () => void;
  durationMs?: number;
};

type ToastItem = ToastPayload & {
  id: number;
  durationMs: number;
};

export function emitToast(payload: ToastPayload) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<ToastPayload>("rm:toast", { detail: payload }));
}

let seq = 1;

export function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const timers = new Map<number, number>();
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<ToastPayload>).detail;
      if (!detail?.text) return;
      const id = seq++;
      const durationMs = detail.durationMs ?? (detail.onUndo ? 4200 : 2400);
      setItems((prev) => [{ ...detail, id, durationMs }, ...prev].slice(0, 3));
      const t = window.setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== id));
        timers.delete(id);
      }, durationMs);
      timers.set(id, t);
    };
    window.addEventListener("rm:toast", onToast);
    return () => {
      window.removeEventListener("rm:toast", onToast);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {items.map((item) => (
        <div
          key={item.id}
          className="toast-item"
          style={{ "--toast-ms": `${item.durationMs}ms` } as React.CSSProperties}
        >
          <span className="toast-text">{item.text}</span>
          <div className="toast-actions">
            {item.onUndo && (
              <button
                type="button"
                className="toast-undo"
                onClick={() => {
                  item.onUndo?.();
                  setItems((prev) => prev.filter((x) => x.id !== item.id));
                }}
              >
                {item.undoLabel || "撤销"}
              </button>
            )}
            <button
              type="button"
              className="toast-dismiss"
              aria-label="关闭通知"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
            >
              ×
            </button>
          </div>
          <i className="toast-timer" aria-hidden />
        </div>
      ))}
    </div>
  );
}
