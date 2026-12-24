"use client";
import { useEffect, useRef, useState } from "react";

export function useAnimatedNumber(
  target: number,
  duration: number,
  immediate = false,
): number {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    if (immediate || duration <= 0 || !Number.isFinite(target)) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    if (Math.abs(target - from) < 0.001) {
      current.current = target;
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + (target - from) * eased;
      current.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(tick);
      else current.current = target;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, immediate]);

  return value;
}

export function AnimatedNumber({
  value,
  duration,
  immediate = false,
  format = (n: number) => String(Math.round(n)),
}: {
  value: number;
  duration: number;
  immediate?: boolean;
  format?: (n: number) => string;
}) {
  const shown = useAnimatedNumber(value, duration, immediate);
  return <>{format(shown)}</>;
}
