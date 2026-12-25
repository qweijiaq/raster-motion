// The downloadable Vite projects use the very same sources as the previews.
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, ".."),
  kitDir = path.join(root, "public/kits");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const topic = (f) => read("src/app/topics/" + f);
const pkg = require("../package.json");
fs.mkdirSync(kitDir, { recursive: true });
const projects = {
  markdown: "Reader",
  photography: "Photography",
  music: "Music",
  gesture: "GestureLab",
  grid: "GridLab",
  color: "ColorLab",
  time: "TimeLab",
  feedback: "FeedbackLab",
  data: "Report",
  forms: "Booking",
};
const deps = Object.fromEntries(
  Object.entries({ ...pkg.dependencies, ...pkg.devDependencies }).filter(
    ([n]) =>
      [
        "react",
        "react-dom",
        "@types/react",
        "@types/react-dom",
        "typescript",
      ].includes(n),
  ),
);
const reset = `
:root{--bg-canvas:white;--bg-surface:#f6f6f5;--ink-primary:#181818;--ink-secondary:#636363;--accent-swiss:#ce3925;--line-subtle:#eee;--line-strong:#aaa;--font-mono:ui-monospace,monospace;--font-sans:"Helvetica Neue",Arial,"PingFang SC",sans-serif}
@media(prefers-color-scheme:dark){:root{--bg-canvas:#151515;--bg-surface:#1d1d1d;--ink-primary:#fafafa;--ink-secondary:#ababab;--accent-swiss:#ff7560;--line-subtle:#292929;--line-strong:#666}}
*{box-sizing:border-box;border:0 solid;padding:0;margin:0}
body{background:var(--bg-canvas);color:var(--ink-primary);font:16px/1.5 var(--font-sans)}
button,input,textarea{appearance:none;font:inherit;letter-spacing:inherit;color:inherit;background:none;border:none}a{color:inherit;text-decoration:none}
button{cursor:pointer}button:disabled{color:var(--ink-secondary);cursor:default;opacity:.6}
img,video,svg{display:block;max-width:100%}h1,h2,h3,h4{font:inherit}ul,ol{list-style:none}
:focus-visible{outline:2px solid currentColor;outline-offset:4px}
[hidden]{display:none!important}
.series{width:min(92%,1400px);margin:6vh auto}
.kit-mode{font-size:15px;color:var(--accent-swiss);margin-bottom:24px}
[role=tablist]{position:relative;display:inline-flex;gap:20px}
[role=tab]{white-space:nowrap;padding-bottom:10px;color:var(--ink-secondary)}
[role=tab][aria-selected=true]{color:var(--ink-primary);font-weight:600}
[role=tablist]>span{position:absolute;left:0;bottom:0;height:1.5px;background:var(--ink-primary);pointer-events:none;transition:transform .26s,width .26s}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important}}
`;
const studies = require("../src/lib/motion-registry/files.json");
const assets = {};
for (const [slug, name] of Object.entries(studies)) {
  const source = read("src/components/demos/" + name + ".tsx");
  const media = [
    ...source.matchAll(/\/plates\/([a-z0-9-]+\.(?:mp3|mp4|jpg))/g),
  ].map((m) => m[1]);
  if (media.length) assets["assets-" + slug] = [...new Set(media)];
}
for (const slug of [
  ...Object.keys(projects),
  "photos",
  ...Object.keys(assets),
]) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "raster-kit-"));
  try {
    const file = (name, s) => {
      const p = path.join(work, name);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, s);
    };
    const plates = fs.readdirSync(path.join(root, "public/plates"));
    const media =
      assets[slug] ??
      (slug === "photos"
        ? [
            "tower.jpg",
            "museum.jpg",
            "home.jpg",
            "glacier.jpg",
            "lake.jpg",
            "valley.jpg",
          ]
        : slug === "music"
          ? plates.filter((f) => /^dawn-(en|zh).mp3$/.test(f))
          : slug === "photography"
            ? plates.filter((f) => f.endsWith(".jpg"))
            : slug === "markdown"
              ? ["tower.jpg", "ridge.jpg", "sea.jpg", "glacier.jpg"]
              : []);
    for (const asset of media)
      file(
        (projects[slug] ? "public/" : "") + "plates/" + asset,
        fs.readFileSync(path.join(root, "public/plates", asset)),
      );
    if (projects[slug]) {
      const view = projects[slug],
        md = slug === "markdown";
      const extensions = md
        ? Object.fromEntries(
            Object.entries(pkg.dependencies).filter(
              ([name]) => !["next", "react", "react-dom"].includes(name),
            ),
          )
        : {};
      file(
        "package.json",
        JSON.stringify(
          {
            name: "raster-" + slug,
            private: true,
            type: "module",
            scripts: { dev: "vite", build: "tsc --noEmit && vite build" },
            dependencies: { ...deps, ...extensions },
            devDependencies: { vite: "^8.0.0" },
          },
          null,
          2,
        ),
      );
      file(
        "tsconfig.json",
        JSON.stringify(
          {
            compilerOptions: {
              target: "ES2022",
              jsx: "react-jsx",
              module: "ESNext",
              moduleResolution: "Bundler",
              strict: true,
              skipLibCheck: true,
              types: ["vite/client"],
            },
            include: ["**/*.ts", "**/*.tsx"],
          },
          null,
          2,
        ),
      );
      file(
        "README.md",
        "# Raster Motion / " +
          slug +
          "\n\nNode.js 22.12+\n\n1. npm install\n2. npm run dev\n3. npm run build\n\n从 main.tsx 查看示例的接入方式。部署时请将 dist 目录作为网站根目录。\n",
      );
      file(
        "index.html",
        '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>Raster Motion · ' +
          slug +
          '</title></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>',
      );
      file("base.css", reset);
      let entry =
        'import {createRoot} from "react-dom/client"\nimport "./base.css"\n';
      if (md) {
        for (const name of [
          "Cover.tsx",
          "Playback.tsx",
          "ReadingTrial.tsx",
          "trial.css",
          "Document.tsx",
          "formatting.ts",
          "editions.ts",
          "Marginalia.tsx",
          "highlight.ts",
          "Lightbox.tsx",
          "Typeset.tsx",
          "proof.css",
          "reader.css",
          "plugins.d.ts",
          "catalog.ts",
          "motion.ts",
          "position.ts",
        ])
          file(name, topic("markdown/" + name));
        file("TabLine.tsx", read("src/components/ui/TabLine.tsx"));
        // Drop links to the host-only case inspector and the project download itself.
        const reader = topic("markdown/Reader.tsx")
          .replace("@/components/ui/TabLine", "./TabLine")
          .replace(/^import .* from "@\/.*";$/gm, "")
          .replace(/const inspect = useInspector\(\);/, "")
          .replace(/\{slug && index !== 30 && \([\s\S]+?\n\s*\)\}/, "")
          .replace(
            /const \{ lang \} = usePreferences\(\),\s*zh = lang === "zh";/,
            "const zh = true;",
          )
          .replace(/<a\s+href="\/kits\/markdown.zip"[\s\S]+?<\/a>/, "");
        file("Reader.tsx", reader);
        file("white-space.md", read("public/topics/white-space.md"));
        entry += `import Reader from "./Reader"
import "katex/dist/katex.min.css"
import "./reader.css"
import initial from "./white-space.md?raw"
import source from "./Typeset.tsx?raw"
import styles from "./proof.css?raw"
import trial from "./ReadingTrial.tsx?raw"
import trialStyle from "./trial.css?raw"
const trialCode = trial.replace('import "./trial.css";',"").replace('<div className="reading-trial">','<div className="reading-trial"><style>{'+JSON.stringify(trialStyle)+'}</style>')
const typesetCode=source.replace('import "./proof.css";','').replace('<div className="proof">','<style>{'+JSON.stringify(styles)+'}</style><div className="proof">')
createRoot(document.getElementById("root")!).render(<Reader trialCode={trialCode} initial={initial} typesetCode={typesetCode}/>)
`;
      } else {
        const helper = {
          gesture: "gesture-physics",
          grid: "grid-math",
          color: "color-science",
          time: "time-rhythm",
          feedback: "feedback-machine",
        }[slug];
        if (helper) file(helper + ".ts", topic(helper + ".ts"));
        const animated = "@/components/demos/AnimatedValue";
        if (topic(view + ".tsx").includes(animated))
          file(
            "AnimatedValue.tsx",
            read("src/components/demos/AnimatedValue.tsx"),
          );
        const index = { photography: 7, music: 6, data: 5, forms: 6 }[slug];
        for (const name of [
          view + ".tsx",
          view + ".css",
          "Art.tsx",
          "Controls.tsx",
          "series.css",
          ...(index === undefined ? [] : ["Score.tsx"]),
          ...(slug === "photography" ? ["markdown/Lightbox.tsx"] : []),
        ])
          file(name, topic(name).replace(animated, "./AnimatedValue"));
        entry += `import {useState} from "react"
import "./series.css"
import View from "./${view}"
${index === undefined ? "" : 'import {Score} from "./Score"'}
function Example(){
 const [study,change] = useState(false)
 const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
 return <main className="series feature">
 ${
   index === undefined
     ? "<View autoDemo={!reducedMotion} reducedMotion={reducedMotion}/>"
     : `{!reducedMotion&&<button className="kit-mode" onClick={()=>change(!study)}>{study?"← 完整案例":"拆解入场动效 →"}</button>}
 {study?<div className="lesson-demo" data-case="${slug}-${index}"><Score slug="${slug}" autoDemo/><View lesson={${index}}/></div>:<View/>}`
 }
 </main>
}
createRoot(document.getElementById("root")!).render(<Example/>)
`;
      }
      file("main.tsx", entry);
    }
    const archive = path.join(kitDir, slug + ".zip");
    fs.rmSync(archive, { force: true });
    execFileSync("zip", ["-X", "-q", "-r", archive, "."], { cwd: work });
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}
