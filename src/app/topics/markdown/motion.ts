import { recipes } from "./catalog";

// Both the scrubber and the exported stylesheet use these keyframes. Timing
// offsets are in document time, so seeking once moves all layers together.
export function motionCSS(index: number, scope = ".markdown") {
  const target = scope + " " + recipes[index][0];
  const rules: string[] = [];
  function cue(
    suffix: string,
    duration: number,
    frames: string,
    delay = 0,
    base = "",
    ease = ".22,.74,.19,1",
    anchor = target,
  ) {
    const id = "raster-" + (index + 1) + "-" + (rules.length + 1);
    rules.push(`  ${anchor}${suffix} {
${base ? "    " + base + "\n" : ""}    animation: ${id} ${duration}ms cubic-bezier(${ease}) ${delay}ms both;
  }
  @keyframes ${id} {
    ${frames.trim().replaceAll("\n", "\n    ")}
  }`);
  }
  function stagger(unit: string, step: number) {
    rules.push(
      [2, 3, 4, 5]
        .map(
          (i) =>
            `  ${target}${unit}:nth-child(${i === 5 ? "n+5" : i}) { animation-delay: ${(i - 1) * step}ms; }`,
        )
        .join("\n"),
    );
  }
  const lift =
    "from { opacity:0; translate:0 .65em; }\nto { opacity:1; translate:0 0; }";
  const slide =
    "from { opacity:0; translate:-.9em 0; }\nto { opacity:1; translate:0 0; }";
  const wipe =
    "from { clip-path:inset(-.25em 100% -.25em 0); }\nto { clip-path:inset(-.25em 0); }";
  const inline = "display:inline-block;";
  const underline =
    "text-decoration:none; background:linear-gradient(currentColor 0 0) left bottom / 100% 1px no-repeat;";
  const line =
    "from { background-size:0 1px; }\nto { background-size:100% 1px; }";
  const film =
    "from { clip-path:inset(0 0 100%); scale:1.08; }\n65% { clip-path:inset(0); }\nto { clip-path:inset(0); scale:1; }";
  if (index === 0) {
    cue(
      "",
      1180,
      `0% { opacity:0; translate:0 .36em; text-shadow:-.32em -.16em #ef482155, .32em .16em #8883; }
32% { opacity:1; translate:0 .03em; text-shadow:-.16em -.08em #ef48217a, .16em .08em #8885; }
78%,100% { opacity:1; translate:0; text-shadow:0 0 transparent, 0 0 transparent; }`,
      0,
      "",
      ".32,.02,.18,1",
    );
  } else if (index < 6) {
    const inset = ["", "1em", ".85em", ".65em", ".45em", ".35em"][index];
    cue(
      "",
      900 - 58 * index,
      `from { clip-path:inset(0 0 100%); translate:0 ${inset}; }
to { clip-path:inset(-.15em); translate:0 0; }`,
    );
  } else if (index === 6) {
    cue(
      "",
      820,
      "from { opacity:.12; word-spacing:.1em; letter-spacing:.12em; }\nto { opacity:1; word-spacing:normal; letter-spacing:.01em; }",
    );
  } else if (index === 7) {
    cue(
      "",
      720,
      "from { font-weight:400; opacity:.54; }\n68% { font-weight:840; opacity:1; }\nto { font-weight:700; opacity:1; }",
    );
  } else if (index === 8) {
    cue(
      "",
      760,
      "from { transform:skewX(14deg); }\n70% { transform:skewX(-2deg); }\nto { transform:skewX(0); }",
      0,
      inline + " transform-origin:left bottom;",
    );
  } else if (index === 9) {
    cue(
      "",
      720,
      "from { background-size:0 .055em; }\n72% { background-size:100% .055em; }\nto { background-size:100% .055em; }",
      0,
      "text-decoration:none; background:linear-gradient(currentColor 0 0) left 52% no-repeat;",
    );
  } else if (index === 10) {
    cue(
      "",
      920,
      `from { background-size:0 74%; }
66% { background-size:100% 74%; }
to { background-size:100% 74%; }`,
      0,
      "background:linear-gradient(#edab426b 0 0) left 78% no-repeat; box-decoration-break:clone;",
      ".4,.08,.21,1",
    );
  } else if ([11, 12, 29, 52].includes(index)) {
    const y = index === 12 ? "-.46em" : ".58em";
    cue(
      "",
      690,
      `from { translate:0 ${y}; scale:1.24; opacity:.2; }
to { translate:0 0; scale:1; opacity:1; }`,
      0,
      inline,
    );
  } else if (index === 13 || index === 47) {
    cue(
      "",
      index === 47 ? 780 : 520,
      `from { opacity:0; translate:0 -.3em; }
44% { opacity:1; translate:0 .08em; scale:.96; }
to { translate:0 0; scale:1; }`,
      0,
      inline,
    );
  } else if (index === 14) {
    cue(
      "",
      820,
      "from { scale:0 1; }\nto { scale:1 1; }",
      0,
      "transform-origin:center;",
      ".58,.07,.18,1",
    );
  } else if (index === 15) {
    cue(
      "",
      880,
      "from { opacity:.1; translate:-1.25em 0; clip-path:inset(0 100% 0 0); }\nto { opacity:1; translate:0 0; clip-path:inset(-.15em); }",
    );
  } else if ([16, 17, 18].includes(index)) {
    cue(" > li", 540, index === 17 ? lift : slide);
    stagger(" > li", 135);
  } else if (index === 19) {
    cue(
      " > button",
      490,
      "from { scale:.4; opacity:0; }\n68% { scale:1.12; }\nto { scale:1; opacity:1; }",
    );
    cue(" > div", 550, slide, 140);
  } else if (index === 20 || index === 54) {
    cue(" thead", 540, wipe);
    cue(" tbody tr", 520, lift, 180);
    stagger(" tbody tr", 265);
  } else if (index === 21 || index === 41) {
    cue(
      " > button span",
      550,
      "from { rotate:-90deg; opacity:.2; }\nto {rotate:0deg; opacity:1;}",
      0,
      inline,
    );
    cue(
      " > div > div",
      690,
      "from { clip-path:inset(0 0 100%); translate:0 -.55em; }\nto { clip-path:inset(0); translate:0 0; }",
      125,
    );
  } else if (index === 22 || index === 23) {
    if (index === 22) cue(" img", 1050, film);
    else {
      cue(" .md-photo", 840, film);
      stagger(" .md-photo", 160);
    }
  } else if ([24, 43, 50, 51].includes(index)) {
    cue("", 680, line, 0, underline);
  } else if (index === 25) {
    cue(" .lines > div", 520, slide);
    stagger(" .lines > div", 85);
  } else if (index === 26) {
    cue(
      ' [data-sign="-"]',
      530,
      "from { opacity:0; translate:.68em 0; }\nto { opacity:1; translate:0 0; }",
    );
    cue(' [data-sign="+"]', 520, slide, 240);
  } else if (index === 27 || index === 56 || index === 44) {
    cue(
      "",
      720,
      "from { opacity:0; translate:0 -.35em; }\nto { opacity:1; translate:0 0; }",
      0,
      index === 44 ? inline : "",
    );
    cue(" .katex-html > .base", 640, wipe, 105);
  } else if (index === 28) {
    cue("", 890, wipe);
  } else if (index === 30) {
    cue(" .proof-text span", 650, lift);
    stagger(" .proof-text span", 68);
  } else if (index >= 35 && index <= 39) {
    const symbols = [
      "translateY(.5em)",
      "translate(-.6em,.6em)",
      "rotate(-115deg) scale(.35)",
      "scale(.48)",
      "translateX(-.58em)",
    ];
    cue(
      " .alert-heading svg",
      560,
      `from { opacity:0; transform:${symbols[index - 35]}; }
to { opacity:1; transform:none; }`,
      0,
      "transform-origin:center;",
    );
    cue(
      " .alert-content",
      630,
      index === 36 ? slide : lift,
      index === 39 ? 320 : 155,
    );
    if (index === 39) cue(" li", 420, wipe, 430);
  } else if (index === 40) {
    cue(" dt", 560, lift);
    cue(" dd", 620, slide, 150);
    rules.push(`  ${target} dt:nth-of-type(n+2) { animation-delay:220ms; }
  ${target} dd:nth-of-type(n+2) { animation-delay:370ms; }`);
  } else if (index === 42) {
    cue(" > button", 560, slide);
    cue(
      " .margin-content > div",
      820,
      "from { opacity:0; translate:-1.5em -.35em; clip-path:inset(0 100% 0 0); }\nto { opacity:1; translate:0 0; clip-path:inset(0); }",
      225,
    );
  } else if (index === 45) {
    cue(
      "",
      830,
      "from { clip-path:inset(0 0 0 100%); }\nto { clip-path:inset(0); }",
    );
  } else if (index === 46) {
    // Animate only the tint. Neither the source text nor its line numbers disappear.
    cue(
      "::before",
      700,
      "from { scale:0 1; opacity:1; }\n70% { scale:1 1; opacity:1; }\nto { scale:1 1; opacity:0; }",
      0,
      'content:""; position:absolute; inset:0; background:#ffbf7038; pointer-events:none; transform-origin:left;',
    );
    rules.push(`  ${target} { position:relative; }
  ${target}:nth-child(n+3)::before { animation-delay:175ms; }
  ${target}:nth-child(n+5)::before { animation-delay:270ms; }`);
  } else if (index === 48) {
    cue(
      " rt",
      810,
      "from { opacity:0; translate:0 .75em; letter-spacing:-.09em; }\nto { opacity:1; translate:0 0; letter-spacing:0; }",
      100,
    );
  } else if (index === 49) {
    cue("", 610, lift, 410);
    cue(" img", 860, wipe, 0, "", undefined, target.replace(" figcaption", ""));
  } else if (index === 53) {
    cue(
      " button",
      730,
      "from {opacity:.3;letter-spacing:.18em;}\nto {opacity:1;letter-spacing:0;}",
    );
  } else if (index === 55) {
    cue(
      "",
      700,
      "from { translate:0 .62em;opacity:0; }\nto { translate:0 0; opacity:1; }",
      230,
      inline,
    );
    rules.push(`  ${scope} del { animation:raster-56-strike 520ms ease both; text-decoration:none; background:linear-gradient(currentColor 0 0) left center / 100% 1px no-repeat; }
  @keyframes raster-56-strike { ${line} }`);
  }
  return (
    "@media (prefers-reduced-motion: no-preference) {\n" +
    rules.join("\n") +
    "\n}"
  );
}
