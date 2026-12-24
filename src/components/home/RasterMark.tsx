import { useRef, useEffect } from "react";

const leaves = Array.from({ length: 9 }, (_, i) => i - 4);
export function RasterMark({ reduced }: { reduced: boolean }) {
  const logo = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = logo.current;
    if (!node || reduced) return;
    const plates = node.querySelectorAll("ellipse");
    const intro = performance.now();

    // A travelling fold opens the mark. Pointer input takes over the same plates.
    const smooth = (t: number) => t * t * (3 - 2 * t);
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      frame = 0,
      prev = 0;
    function update(now: number) {
      const blend = 1 - Math.exp(-Math.min(45, now - prev) / 115);
      prev = now;
      x += (tx - x) * blend;
      y += (ty - y) * blend;
      plates.forEach((el, i) => {
        const k = leaves[i];
        const t = Math.max(0, Math.min(1, (now - intro - i * 46) / 850));
        const fold = Math.sin(Math.PI * smooth(t));
        el.setAttribute(
          "transform",
          `translate(${628 + k * (17 - fold * 6) + x * 4} ${87 + y * 8 + x * k * 4 - fold * 14}) rotate(${22 - fold * 43 + x * 14 + y * k * 2.5})`,
        );
      });
      frame =
        now - intro < 1260 || Math.abs(x - tx) + Math.abs(y - ty) > 0.0004
          ? requestAnimationFrame(update)
          : 0;
    }
    function run() {
      if (!frame) {
        prev = performance.now();
        frame = requestAnimationFrame(update);
      }
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const r = node!.getBoundingClientRect();
      tx = (2 * (e.clientX - r.x)) / r.width - 1;
      ty = (2 * (e.clientY - r.y)) / r.height - 1;
      run();
    }
    function reset() {
      tx = ty = 0;
      run();
    }
    run();
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      plates.forEach((p, i) =>
        p.setAttribute(
          "transform",
          `translate(${628 + leaves[i] * 17} 87) rotate(22)`,
        ),
      );
    };
  }, [reduced]);
  return (
    <svg
      ref={logo}
      aria-hidden="true"
      viewBox="0 0 1380 182"
      style={{ display: "block", width: "100%", overflow: "visible" }}
      fill="currentColor"
    >
      <g
        fontFamily='"Helvetica Neue",Helvetica,Arial,sans-serif'
        fontWeight="700"
        fontSize="191"
        letterSpacing="-8.5"
      >
        <text x="-12" y="155" textLength="509" lengthAdjust="spacingAndGlyphs">
          Raster
        </text>
        <text x="752" y="155" textLength="631" lengthAdjust="spacingAndGlyphs">
          Motion
        </text>
      </g>
      <g fill="var(--signal)" stroke="var(--bg-canvas)" strokeWidth="3.8">
        {leaves.map((k) => (
          <ellipse
            key={k}
            transform={`translate(${628 + k * 17} 87) rotate(22)`}
            rx="22"
            ry="76"
          />
        ))}
      </g>
    </svg>
  );
}
