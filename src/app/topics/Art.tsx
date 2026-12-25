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
      ) : slug === "forms" ? (
        <div className="stub">
          <strong>入场券</strong>
          <TicketArt />
          <span>Raster Gallery　06</span>
        </div>
      ) : slug === "grid" ? (
        <div className="cover-grid" aria-hidden>
          <span /><span /><span /><span /><i /><b />
        </div>
      ) : slug === "color" ? (
        <div className="cover-color" aria-hidden>
          <i /><b />
        </div>
      ) : slug === "time" ? (
        <div className="cover-time" aria-hidden>
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="46" fill="#fff" stroke="#18181b" strokeWidth="4" />
            <line x1="60" y1="66" x2="60" y2="26" stroke="#18181b" strokeWidth="4.5" />
            <line x1="60" y1="60" x2="88" y2="60" stroke="#18181b" strokeWidth="3.5" />
            <line x1="60" y1="70" x2="40" y2="30" stroke="#e0311f" strokeWidth="2.2" />
            <circle cx="40" cy="30" r="4.5" fill="#e0311f" />
          </svg>
        </div>
      ) : slug === "depth" ? (
        <div className="cover-depth" aria-hidden>
          <i /><b /><em />
        </div>
      ) : slug === "gesture" ? (
        <div className="cover-gesture" aria-hidden>
          <span /><i />
        </div>
      ) : slug === "feedback" ? (
        <div className="cover-feedback" aria-hidden>
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="8" />
            <circle cx="60" cy="60" r="38" fill="none" stroke="#e0311f" strokeWidth="8" strokeLinecap="round" strokeDasharray="175 240" transform="rotate(-90 60 60)" />
            <path d="M44 61 L55 72 L77 49" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <div className="cover-mono" aria-hidden>
          <span>{({ scroll:"13", cards:"14", navigation:"15", loading:"16", spring:"17", typography:"18", icons:"19", overlays:"20", lists:"21", search:"22", charts:"23", a11y:"24" } as Record<string, string>)[slug] ?? "00"}</span>
          <b>{({ scroll:"↕", cards:"▤", navigation:"⇄", loading:"◔", spring:"∿", typography:"Aa", icons:"✦", overlays:"◱", lists:"≡", search:"⌕", charts:"▥", a11y:"◐" } as Record<string, string>)[slug] ?? "●"}</b>
        </div>
      )}
    </div>
  );
}
