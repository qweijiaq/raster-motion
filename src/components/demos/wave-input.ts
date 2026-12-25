import React from "react";

// Capture only real pointers. A tour dispatches the same events on an isolated node.
export function dragAxis(
  name: string,
  value: number,
  min: number,
  max: number,
  update: (v: number) => void,
  vertical = false,
  step = 1,
) {
  const change = (n: number) =>
    update(Math.max(min, Math.min(max, Math.round(n / step) * step)));
  const read = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const fraction = vertical
      ? (rect.bottom - e.clientY) / rect.height
      : (e.clientX - rect.left) / rect.width;
    change(min + (max - min) * fraction);
  };
  const end = (e: React.PointerEvent<HTMLElement>) => {
    if (e.currentTarget.dataset.grab === String(e.pointerId))
      delete e.currentTarget.dataset.grab;
  };
  return {
    role: "slider",
    tabIndex: 0,
    "aria-label": name,
    "aria-valuenow": value,
    "aria-valuemin": min,
    "aria-valuemax": max,
    "aria-orientation": vertical
      ? ("vertical" as const)
      : ("horizontal" as const),
    "data-region": "",
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || !e.isPrimary) return;
      if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.grab = String(e.pointerId);
      read(e);
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.currentTarget.dataset.grab === String(e.pointerId)) read(e);
    },
    onPointerUp: end,
    onPointerCancel: end,
    onLostPointerCapture: end,
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      const jump = Math.max(step, Math.round((max - min) * 0.1));
      const dest: Record<string, number> = {
        Home: min,
        End: max,
        ArrowLeft: value - step,
        ArrowDown: value - step,
        ArrowRight: value + step,
        ArrowUp: value + step,
        PageUp: value + jump,
        PageDown: value - jump,
      };
      if (Object.hasOwn(dest, e.key)) {
        e.preventDefault();
        e.stopPropagation();
        change(dest[e.key]);
      }
    },
  };
}

// A press stays a click until the pointer travels. Commit one gesture at release.
export function usePull(
  commit: (dx: number, dy: number) => void,
  click: () => void,
) {
  const start = React.useRef<{ x: number; y: number; id: number } | null>(null);
  const [delta, move] = React.useState({ x: 0, y: 0 });
  const ignoreClick = React.useRef(false);
  const stop = (e: React.PointerEvent<HTMLElement>) => {
    if (start.current?.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x,
      dy = e.clientY - start.current.y;
    start.current = null;
    move({ x: 0, y: 0 });
    if (e.type !== "pointerup") {
      ignoreClick.current = true;
      return;
    }
    const unit =
      (e.currentTarget.closest("[data-wave]")?.getBoundingClientRect().width ||
        300) / 100;
    if (Math.hypot(dx, dy) > 4) {
      ignoreClick.current = true;
      commit(dx / unit, dy / unit);
    }
  };
  const handlers = {
    "data-region": "",
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || !e.isPrimary) return;
      if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
      ignoreClick.current = false;
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const from = start.current;
      if (!from || e.pointerId !== from.id) return;
      move({ x: e.clientX - from.x, y: e.clientY - from.y });
    },
    onPointerUp: stop,
    onLostPointerCapture: stop,
    onPointerCancel: stop,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      if (!e.detail || !ignoreClick.current) click();
      ignoreClick.current = false;
    },
  };
  return { handlers, delta };
}

// When a transition is restarted, the previous timer must not finish the new one.
export function useAfter() {
  const id = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(id.current), []);
  return (work: () => void, ms: number) => {
    window.clearTimeout(id.current);
    if (ms <= 0) work();
    else id.current = window.setTimeout(work, ms);
  };
}

// Coordinates use a unit square, independent of preview size and pixel density.
export function surface(
  move: (x: number, y: number) => void,
  release?: () => void,
  hover = false,
) {
  function read(e: React.PointerEvent<HTMLElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    move(
      Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)),
      Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)),
    );
  }
  function end(e: React.PointerEvent<HTMLElement>) {
    if (e.currentTarget.dataset.grab !== String(e.pointerId)) return;
    delete e.currentTarget.dataset.grab;
    release?.();
  }
  return {
    "data-region": "",
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (!e.isPrimary || e.button !== 0) return;
      if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.grab = String(e.pointerId);
      read(e);
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (
        e.currentTarget.dataset.grab === String(e.pointerId) ||
        (hover && e.pointerType === "mouse" && !e.buttons)
      )
        read(e);
    },
    onPointerUp: end,
    onLostPointerCapture: end,
    onPointerCancel: end,
  };
}
