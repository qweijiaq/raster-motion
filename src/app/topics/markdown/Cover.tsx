import { useState, type CSSProperties } from "react";

// The two counters are cut all the way through each printing plate.
const white =
  "M-116 -92H-46L-29 -137H27L2 -92H116V133H70V120H-70V133H-116Z M-70 -54V-5H70V-54Z M-70 33V82H70V33Z";

export function Cover({
  id,
  title,
  lead,
}: {
  id: string;
  title: string;
  lead: string;
}) {
  const cut = lead.indexOf("，") + 1;
  const [closed, set] = useState(false);
  const glyph = Array.from(title.trim()).pop();
  return (
    <div className="essay-cover">
      <div className="cover-copy">
        <div className="imprint">
          Raster Press <span>01</span>
        </div>
        <h1
          id={id}
          style={{ fontSize: title.length === 5 ? "8.2cqw" : undefined }}
        >
          {title}
        </h1>
        <p>
          {cut ? (
            <>
              {lead.slice(0, cut)}
              <br />
              {lead.slice(cut)}
            </>
          ) : (
            lead
          )}
        </p>
        <a href="#study-1">
          拆解动效{" "}
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
          >
            <path d="M2 10H17M10 3l7 7-7 7" />
          </svg>
        </a>
      </div>
      <button
        className="type-press"
        aria-label="合拢字模"
        aria-pressed={closed}
        onClick={() => set(!closed)}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const b = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width,
            y = (e.clientY - b.top) / b.height;
          e.currentTarget.style.setProperty(
            "--spread",
            String(0.25 + x * 0.88),
          );
          e.currentTarget.style.setProperty(
            "--incline",
            String((y - 0.5) * 0.67),
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--spread");
          e.currentTarget.style.removeProperty("--incline");
        }}
      >
        <svg viewBox="0 0 440 380" aria-hidden="true">
          <g transform="translate(220 185) scale(.865)">
            {Array.from({ length: 16 }, (_, i) => (
              <g
                key={i}
                style={
                  {
                    "--plane": i / 15 - 0.5,
                    "--order": 15 - i,
                  } as CSSProperties
                }
              >
                {glyph === "白" ? (
                  <path fillRule="evenodd" d={white} />
                ) : (
                  <text
                    x="0"
                    y="92"
                    textAnchor="middle"
                    fontWeight="800"
                    fontSize="254"
                  >
                    {glyph}
                  </text>
                )}
              </g>
            ))}
          </g>
        </svg>
      </button>
    </div>
  );
}
