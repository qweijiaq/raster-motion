import React from "react";

// Vector masters for the miniature print collection. All coordinates are in print units.
export function PrintPlate({
  index,
  mono = false,
}: {
  index: number;
  mono?: boolean;
}) {
  const k = Math.abs(index) % 12;
  const [paper, ink, spot] = mono
    ? ["#edece8", "#161616", "#939393"]
    : [
        ["#e8e4d6", "#161614", "#e4421e"],
        ["#20282b", "#f1e9d6", "#aebfb1"],
        ["#db4221", "#201d19", "#ffcf92"],
        ["#f3eee2", "#1e2829", "#c04b33"],
        ["#9db0af", "#182726", "#f7e3ad"],
        ["#151515", "#d6cbb2", "#f55a25"],
        ["#e5dfcc", "#263847", "#e05b34"],
        ["#e9e2d1", "#151618", "#5f8290"],
        ["#383c33", "#e9e8d6", "#acb4a0"],
        ["#f5bf6d", "#271b18", "#e7552f"],
        ["#ece7dc", "#353332", "#b13619"],
        ["#1d292f", "#ece8d3", "#9aafb4"],
      ][k];
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);
  const title = [
    "Forma",
    "Nocturne",
    "Tempo",
    "Nord",
    "Coast",
    "Phase",
    "N°06",
    "Mono",
    "Folia",
    "Soleil",
    "Atlas",
    "Ocean",
  ][k];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 132"
      preserveAspectRatio="none"
      style={{ width: "100%", height: "100%", display: "block" }}
      fontFamily="Helvetica Neue, Arial,sans-serif"
      fill={ink}
    >
      <rect width="100" height="132" fill={paper} />
      {k === 0 &&
        range(19).map((i) => (
          <path
            key={i}
            d={`M${5 + i * 5} 118v${-38 - 31 * Math.sin(i * 0.29 + 0.4)}`}
            stroke={i < 6 ? spot : ink}
            strokeWidth="3.6"
          />
        ))}
      {k === 1 && (
        <>
          <circle cx="66" cy="66" r="24" fill={ink} />
          {range(14).map((i) => (
            <path
              key={i}
              d={`M0 ${76 + i * 3} q28 -22 53 0t50 -3`}
              stroke={i > 6 ? spot : paper}
              fill="none"
              strokeWidth="1.8"
            />
          ))}
        </>
      )}
      {k === 2 &&
        range(20).map((i) => (
          <ellipse
            key={i}
            fill="none"
            cx="51"
            cy="76"
            rx="41"
            ry="15"
            transform={`rotate(${i * 8} 51 76)`}
            stroke={ink}
            strokeWidth="1.2"
          />
        ))}
      {k === 3 && (
        <>
          <circle cx="73" cy="51" r="14" fill={spot} />
          <path d="M0 97 24 72 34 80 57 44 85 90 100 69V132H0Z" />
          <path fill={paper} d="m57 44 -3 25 12 16 -8 -6 15 29 -30 -43z" />
        </>
      )}
      {k === 4 && (
        <>
          <circle cx="30" cy="60" r="18" fill={spot} />
          {range(13).map((i) => (
            <path
              key={i}
              d={`M0 ${82 + i * 4} C46 ${54 + i * 6} 63 ${112 - i * 3} 100 ${51 + i * 6}`}
              stroke={ink}
              fill="none"
              strokeWidth={1 + i * 0.17}
            />
          ))}
        </>
      )}
      {k === 5 &&
        range(15).map((i) => (
          <circle
            key={i}
            cx={50 + 1.4 * i}
            cy={74 - i * 0.6}
            r={44 - i * 2.88}
            fill={i === 14 ? spot : i % 2 ? paper : ink}
          />
        ))}
      {k === 6 &&
        range(10).map((i) => (
          <path
            key={i}
            d={`M5 ${36 + i * 8}L45 ${57 + i * 8}V${64 + i * 8}L5 ${43 + i * 8}ZM50 ${57 + i * 8}l45 -25v7l-45 25z`}
            fill={i === 4 ? spot : ink}
          />
        ))}
      {k === 7 &&
        range(24).map((i) => (
          <rect
            key={i}
            x={4 + (i % 4) * 24}
            y={34 + Math.floor(i / 4) * 15}
            width="20"
            height="12"
            transform={`rotate(${(Math.floor(i / 4) * i) / 2} ${14 + (i % 4) * 24} ${40 + Math.floor(i / 4) * 15})`}
            fill={i % 5 ? ink : spot}
          />
        ))}
      {k === 8 &&
        range(21).map((i) => (
          <ellipse
            key={i}
            cx="50"
            cy="80"
            rx="41"
            ry="8"
            fill="none"
            stroke={i % 2 ? ink : spot}
            transform={`rotate(${i * 8.57} 50 80)`}
          />
        ))}
      {k === 9 && (
        <>
          <circle cx="51" cy="83" r="41" fill={spot} />
          {range(13).map((i) => (
            <rect
              key={i}
              x="0"
              y={81 + i * 4}
              height={1 + i * 0.23}
              width="100"
            />
          ))}
        </>
      )}
      {k === 10 &&
        range(15).map((i) => (
          <path
            key={i}
            d={`M-5 ${32 + i * 6} L${20 + i * 4} ${68 + i * 3} 105 ${28 + i * 6}`}
            stroke={i < 5 ? spot : ink}
            strokeWidth="3"
            fill="none"
          />
        ))}
      {k === 11 &&
        range(32).map((i) => (
          <path
            key={i}
            d={`M-2 ${42 + i * 2.6} Q 42 ${100 - i} 58 ${66 + i * 0.9} T105 ${62 + i * 2}`}
            fill="none"
            stroke={i % 4 ? ink : spot}
            strokeWidth=".9"
          />
        ))}
      <text x="7" y="10" fontSize="4" letterSpacing=".7">
        RASTER PRESS
      </text>
      <text x="93" y="10" textAnchor="end" fontSize="4">
        0{k + 1}
      </text>
      <text
        x="6"
        y="28"
        fontFamily={k % 2 ? "Georgia,serif" : "Helvetica Neue,Arial,sans-serif"}
        fontSize={k === 1 ? 18 : 21}
        fontWeight={k % 2 ? 400 : 650}
        letterSpacing="-1.2"
      >
        {title}
      </text>
      <rect width="4" height="132" fill="#191713" opacity=".12" />
      <rect x="4" width=".8" height="132" fill="#fff" opacity=".36" />
    </svg>
  );
}
