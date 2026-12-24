import React from "react";

/**
 * High-craft Swiss International Style architectural photography plates
 * and modernist book cover editions — self-contained vector plates with
 * crisp halftone dot textures, calibrated tonal depth, and real typographic scale.
 */
export function PhotoArtwork({
  variant,
  className = "",
}: {
  variant: "facade" | "station" | "bridge";
  className?: string;
}) {
  if (variant === "facade") {
    return (
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full block ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rm-sky-facade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7D5CE" />
            <stop offset="100%" stopColor="#ECEAE3" />
          </linearGradient>
          <linearGradient id="rm-conc-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4F3EE" />
            <stop offset="100%" stopColor="#DCDAD2" />
          </linearGradient>
          <linearGradient id="rm-conc-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1E1D" />
            <stop offset="100%" stopColor="#10100F" />
          </linearGradient>
          <pattern id="rm-dots-facade" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.7" fill="#111111" fillOpacity="0.16" />
          </pattern>
        </defs>

        <rect width="640" height="400" fill="url(#rm-sky-facade)" />
        {/* Architectural shadow wing */}
        <polygon points="0,0 242,0 242,400 0,400" fill="url(#rm-conc-shadow)" />
        {/* Diagonal sunlight bevel */}
        <polygon points="242,0 640,0 640,400 242,400" fill="url(#rm-conc-light)" />
        <polygon points="242,262 640,118 640,400 242,400" fill="url(#rm-dots-facade)" />

        {/* Precast structural grid bays */}
        {[276, 392, 508].map((x) => (
          <g key={x}>
            <rect x={x} y="44" width="88" height="162" fill="#191918" />
            <rect x={x} y="44" width="14" height="162" fill="#0E0E0D" />
            <line x1={x} y1="125" x2={x + 88} y2="125" stroke="#2F2F2D" strokeWidth="2" />
            <line x1={x + 44} y1="44" x2={x + 44} y2="206" stroke="#2F2F2D" strokeWidth="1.5" />
            <rect x={x + 14} y="206" width="74" height="6" fill="#B8B5AA" />
          </g>
        ))}

        {/* Horizontal datum & shadow step */}
        <line x1="0" y1="262" x2="640" y2="262" stroke="#111111" strokeWidth="1.5" />
        <rect x="242" y="262" width="398" height="138" fill="#141413" fillOpacity="0.06" />

        {/* Grounded vertical mullions on left wing */}
        {[48, 96, 144, 192].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#F3F2ED" strokeOpacity="0.07" strokeWidth="1" />
        ))}
        {[88, 176, 262, 344].map((y) => (
          <line key={y} x1="0" y1={y} x2="242" y2={y} stroke="#F3F2ED" strokeOpacity="0.07" strokeWidth="1" />
        ))}

        {/* Micro plate typography */}
        <text x="24" y="42" fill="#F3F2ED" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
          FIG. 01 — BASEL
        </text>
        <text x="24" y="370" fill="#98968E" fontSize="10" fontFamily="monospace" letterSpacing="1">
          47.5596° N · ELEV. +260m
        </text>
        <line x1="276" y1="312" x2="596" y2="312" stroke="#111111" strokeWidth="1" strokeOpacity="0.35" />
        <text x="276" y="336" fill="#111111" fontSize="22" fontWeight="600" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-0.8">
          West Facade Bays
        </text>
        <text x="276" y="362" fill="#5C5A54" fontSize="11" fontFamily="monospace" letterSpacing="1">
          MODULE 600 × 1200 MM · 2023
        </text>
        <circle cx="586" cy="340" r="8" fill="#E62E00" />
      </svg>
    );
  }

  if (variant === "station") {
    return (
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full block ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rm-station-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121213" />
            <stop offset="55%" stopColor="#1E1E20" />
            <stop offset="100%" stopColor="#0E0E0F" />
          </linearGradient>
        </defs>

        <rect width="640" height="400" fill="url(#rm-station-bg)" />

        {/* Perspective canopy rays */}
        <line x1="0" y1="0" x2="500" y2="218" stroke="#F3F2ED" strokeOpacity="0.16" strokeWidth="1.5" />
        <line x1="120" y1="0" x2="500" y2="218" stroke="#F3F2ED" strokeOpacity="0.11" strokeWidth="1" />
        <line x1="260" y1="0" x2="500" y2="218" stroke="#F3F2ED" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="640" y1="0" x2="500" y2="218" stroke="#F3F2ED" strokeOpacity="0.14" strokeWidth="1" />

        {/* Platform slab perspective */}
        <polygon points="0,400 500,218 640,218 640,400" fill="#232326" />
        <polygon points="0,400 500,218 500,400" fill="#18181A" />
        <line x1="0" y1="322" x2="500" y2="218" stroke="#E62E00" strokeWidth="2" strokeOpacity="0.85" />

        {/* Canopy steel columns */}
        <rect x="64" y="100" width="12" height="300" fill="#E6E4DC" fillOpacity="0.85" />
        <rect x="210" y="138" width="9" height="220" fill="#B6B4AC" fillOpacity="0.7" />
        <rect x="330" y="166" width="6" height="154" fill="#8A8881" fillOpacity="0.6" />
        <rect x="422" y="186" width="4" height="106" fill="#686660" fillOpacity="0.55" />

        {/* Iconic Swiss Railway Clock */}
        <g transform="translate(500, 118)">
          <rect x="-58" y="-82" width="116" height="12" fill="#2A2A2E" />
          <line x1="0" y1="-70" x2="0" y2="-48" stroke="#C8C6BE" strokeWidth="3" />
          <circle cx="0" cy="0" r="46" fill="#F6F5F0" stroke="#2D2D31" strokeWidth="5" />
          {/* 12 hour ticks */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-39"
              x2="0"
              y2={i % 3 === 0 ? "-30" : "-34"}
              stroke="#111111"
              strokeWidth={i % 3 === 0 ? "3" : "1.8"}
              transform={`rotate(${i * 30})`}
            />
          ))}
          <line x1="0" y1="6" x2="-12" y2="-18" stroke="#111111" strokeWidth="4.2" strokeLinecap="square" />
          <line x1="0" y1="8" x2="22" y2="-22" stroke="#111111" strokeWidth="2.8" strokeLinecap="square" />
          <line x1="0" y1="10" x2="0" y2="-28" stroke="#E62E00" strokeWidth="1.8" />
          <circle cx="0" cy="-28" r="3.6" fill="#E62E00" />
          <circle cx="0" cy="0" r="2.2" fill="#111111" />
        </g>

        <text x="28" y="42" fill="#F3F2ED" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
          FIG. 02 — ZÜRICH HB
        </text>
        <text x="28" y="64" fill="#98968E" fontSize="10" fontFamily="monospace" letterSpacing="1">
          PLATFORM 04 · STOP-TO-GO 58.5s
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full block ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rm-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D1D1F" />
          <stop offset="100%" stopColor="#121213" />
        </linearGradient>
        <pattern id="rm-hatch-bridge" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="0" y1="8" x2="8" y2="0" stroke="#F3F2ED" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="#E6E4DC" />
      {/* Subtle architectural elevation grid */}
      {[128, 256, 384, 512].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="236" stroke="#111111" strokeOpacity="0.07" strokeWidth="1" />
      ))}
      {[64, 128, 192].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#111111" strokeOpacity="0.07" strokeWidth="1" />
      ))}

      {/* River plane */}
      <rect x="0" y="236" width="640" height="164" fill="url(#rm-water)" />
      <rect x="0" y="236" width="640" height="164" fill="url(#rm-hatch-bridge)" />

      {/* Bridge deck */}
      <rect x="0" y="156" width="640" height="18" fill="#111111" />
      <line x1="0" y1="152" x2="640" y2="152" stroke="#111111" strokeWidth="1.5" />

      {/* Arched spans */}
      <path d="M 48 236 Q 160 174 272 236" fill="none" stroke="#111111" strokeWidth="8" />
      <path d="M 272 236 Q 384 174 496 236" fill="none" stroke="#111111" strokeWidth="8" />
      <path d="M 496 236 Q 580 184 640 218" fill="none" stroke="#111111" strokeWidth="8" />

      {/* Piers */}
      <rect x="40" y="174" width="16" height="154" fill="#111111" />
      <rect x="264" y="174" width="16" height="154" fill="#111111" />
      <rect x="488" y="174" width="16" height="154" fill="#111111" />

      {/* Water reflections */}
      <path d="M 48 236 Q 160 298 272 236" fill="none" stroke="#F3F2ED" strokeOpacity="0.16" strokeWidth="2" />
      <path d="M 272 236 Q 384 298 496 236" fill="none" stroke="#F3F2ED" strokeOpacity="0.16" strokeWidth="2" />
      <line x1="0" y1="308" x2="640" y2="308" stroke="#F3F2ED" strokeOpacity="0.09" strokeWidth="1" />

      <text x="28" y="42" fill="#111111" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
        FIG. 03 — LIMMAT CROSSING
      </text>
      <text x="580" y="42" fill="#E62E00" fontSize="11" fontFamily="monospace" fontWeight="600" textAnchor="end">
        1:250
      </text>
      <text x="28" y="368" fill="#98968E" fontSize="10" fontFamily="monospace" letterSpacing="1">
        SECTION A-A · REINFORCED CONCRETE · 2022
      </text>
    </svg>
  );
}

export function BookCoverArtwork({
  variant,
  className = "",
}: {
  variant: "grid" | "type" | "color";
  className?: string;
}) {
  if (variant === "grid") {
    return (
      <svg
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="300" height="400" fill="#F4F2EC" />
        {/* Hairline book grid */}
        {[24, 92, 160, 228, 276].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#111111" strokeOpacity="0.07" strokeWidth="1" />
        ))}
        <text x="24" y="54" fill="#111111" fontSize="26" fontWeight="700" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-1">
          Grid
        </text>
        <text x="24" y="80" fill="#111111" fontSize="26" fontWeight="700" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-1">
          Systems
        </text>
        <text x="24" y="102" fill="#5C5A54" fontSize="10" fontFamily="monospace" letterSpacing="1">
          MANUAL · 176 PP
        </text>
        {/* Classic Swiss matrix composition */}
        <rect x="24" y="132" width="120" height="106" fill="#111111" />
        <rect x="156" y="132" width="120" height="106" fill="#E62E00" />
        <rect x="24" y="250" width="54" height="86" fill="#D5D2C8" />
        <rect x="90" y="250" width="54" height="86" fill="#111111" fillOpacity="0.14" />
        <rect x="156" y="250" width="120" height="86" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
        <line x1="24" y1="362" x2="276" y2="362" stroke="#111111" strokeWidth="1.5" />
        <text x="24" y="382" fill="#111111" fontSize="10" fontFamily="monospace">
          ED. 1981
        </text>
        <text x="276" y="382" fill="#5C5A54" fontSize="10" fontFamily="monospace" textAnchor="end">
          B-01
        </text>
      </svg>
    );
  }

  if (variant === "type") {
    return (
      <svg
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="300" height="400" fill="#111112" />
        <text x="22" y="136" fill="#F6F5F0" fontSize="126" fontWeight="700" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-6">
          Aa
        </text>
        <line x1="24" y1="164" x2="276" y2="164" stroke="#E62E00" strokeWidth="4" />
        <text x="24" y="206" fill="#F6F5F0" fontSize="22" fontWeight="600" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-0.6">
          New Typography
        </text>
        <text x="24" y="232" fill="#98968E" fontSize="11" fontFamily="monospace" letterSpacing="1">
          DIE NEUE TYPOGRAPHIE
        </text>
        <text x="24" y="280" fill="#7D7B73" fontSize="10.5" fontFamily="Helvetica Neue, Inter, sans-serif">
          Asymmetry, clarity, and
        </text>
        <text x="24" y="298" fill="#7D7B73" fontSize="10.5" fontFamily="Helvetica Neue, Inter, sans-serif">
          structural proportion.
        </text>
        <line x1="24" y1="362" x2="276" y2="362" stroke="#343438" strokeWidth="1" />
        <text x="24" y="382" fill="#F6F5F0" fontSize="10" fontFamily="monospace">
          ED. 1928
        </text>
        <text x="276" y="382" fill="#98968E" fontSize="10" fontFamily="monospace" textAnchor="end">
          B-02
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full block ${className}`}
      aria-hidden="true"
    >
      <rect width="300" height="400" fill="#ECEAE3" />
      <rect x="0" y="0" width="300" height="226" fill="#E62E00" />
      <circle cx="150" cy="226" r="76" fill="#111111" />
      <text x="24" y="54" fill="#111111" fontSize="26" fontWeight="700" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-1">
        Signal &
      </text>
      <text x="24" y="82" fill="#111111" fontSize="26" fontWeight="700" fontFamily="Helvetica Neue, Inter, sans-serif" letterSpacing="-1">
        Contrast
      </text>
      <text x="24" y="106" fill="#111111" fillOpacity="0.82" fontSize="10" fontFamily="monospace" letterSpacing="1">
        5.07 : 1 VERIFIED
      </text>
      <line x1="24" y1="362" x2="276" y2="362" stroke="#111111" strokeWidth="1.5" />
      <text x="24" y="382" fill="#111111" fontSize="10" fontFamily="monospace">
        ED. 2024
      </text>
      <text x="276" y="382" fill="#5C5A54" fontSize="10" fontFamily="monospace" textAnchor="end">
        B-03
      </text>
    </svg>
  );
}
