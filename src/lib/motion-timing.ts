export const timing = {
  settle: "cubic-bezier(.2,.78,.18,1)",
  leave: "cubic-bezier(.32,0,.24,1)",
  layout: 340,
  enter: 460,
  exit: 320,
  dwell: 120,
  confirmation: 1800,
};

// Both surfaces use top-left transform origins. Use the displayed rectangle,
// including any unfinished motion, as the start of the next transition.
export function placement(from: DOMRect, base: DOMRect) {
  return `translate(${from.x - base.x}px,${from.y - base.y}px) scale(${from.width / base.width},${from.height / base.height})`;
}
