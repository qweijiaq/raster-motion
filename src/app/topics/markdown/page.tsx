import { readFile } from "node:fs/promises";
import Reader from "./Reader";
import "katex/dist/katex.min.css";
import "./reader.css";
export const metadata = { title: "字与留白 · Markdown 专题 — Raster Motion" };
export default async function Page() {
  const initial = await readFile(
    process.cwd() + "/public/topics/white-space.md",
    "utf8",
  );
  const [tsx, style, trial, trialStyle] = await Promise.all(
    ["Typeset.tsx", "proof.css", "ReadingTrial.tsx", "trial.css"].map((name) =>
      readFile(process.cwd() + "/src/app/topics/markdown/" + name, "utf8"),
    ),
  );
  const typesetCode = tsx
    .replace('import "./proof.css";', "")
    .replace(
      '<div className="proof">',
      "<style>{" + JSON.stringify(style) + '}</style>\n<div className="proof">',
    );
  const trialCode = trial
    .replace('import "./trial.css";', "")
    .replace(
      '<div className="reading-trial">',
      '<div className="reading-trial"><style>{' +
        JSON.stringify(trialStyle) +
        "}</style>",
    );
  return (
    <Reader trialCode={trialCode} initial={initial} typesetCode={typesetCode} />
  );
}
