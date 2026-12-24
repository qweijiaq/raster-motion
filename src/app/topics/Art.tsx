import type { CSSProperties } from "react";
export const pad = (i: number) => String(i).padStart(2, "0");
export function Groove({
  playing = false,
  hue = 0,
}: {
  playing?: boolean;
  hue?: number;
}) {
  return (
    <div
      aria-hidden
      className={"record" + (playing ? " running" : "")}
      style={{ "--label": hue % 2 ? "#e2d3ad" : "#f9572c" } as CSSProperties}
    >
      <div>
        <b>Side {hue % 2 ? "B" : "A"}</b>
        <span>33 ⅓</span>
      </div>
    </div>
  );
}
export function Fan({ turn = 0 }: { turn?: number }) {
  return (
    <svg viewBox="0 0 360 238" aria-hidden className="motion-fan">
      {Array.from({ length: 28 }, (_, i) => (
        <ellipse
          key={i}
          cx={110 + i * 5}
          cy={120}
          rx="85"
          ry="33"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          transform={
            "rotate(" + (i * (4 + turn) + 28) + " " + (110 + i * 5) + " 120)"
          }
        />
      ))}
    </svg>
  );
}
export function TicketArt() {
  return (
    <svg className="ticket-art" viewBox="0 0 300 200" aria-hidden>
      <path fill="#161616" d="M0 0h300v200H0z" />
      {Array.from({ length: 13 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 24 - 12},200 L${i * 17 + 66},0 h${1 + i * 0.95} L${i * 24 + 7},200Z`}
          style={{ animationDelay: i * 34 + "ms" }}
          fill="#f4e6ba"
        />
      ))}
    </svg>
  );
}
export const hours = [16, 22, 18, 32, 25, 43, 39, 27, 46, 37, 49, 55];
export function Print({ slug }: { slug: string }) {
  return (
    <div className={"issue-print " + slug} aria-hidden>
      {slug === "markdown" ? (
        <div className="type-cover">
          <b>Aa</b>
          <i>01</i>
        </div>
      ) : slug === "photography" ? (
        <>
          <img
            src="/plates/ridge.jpg"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div>光与影</div>
        </>
      ) : slug === "music" ? (
        <Groove />
      ) : slug === "anatomy" ? (
        <Fan />
      ) : slug === "data" ? (
        <div className="paper-chart">
          {hours.map((v, i) => (
            <i
              key={i}
              style={{ height: v * 1.69 + "%", transitionDelay: i * 22 + "ms" }}
            />
          ))}
        </div>
      ) : (
        <div className="stub">
          <strong>入场券</strong>
          <TicketArt />
          <span>Raster Gallery　06</span>
        </div>
      )}
    </div>
  );
}
