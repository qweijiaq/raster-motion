import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import { issues } from "../issues";
import Workbench from "../Workbench";
import "../series.css";
const files: Record<string, string> = {
  gesture: "GestureLab",
  photography: "Photography",
  music: "Music",
  data: "Report",
  forms: "Booking",
  grid: "GridLab",
  color: "ColorLab",
  time: "TimeLab",
  feedback: "FeedbackLab",
};
const withScore = new Set(["photography", "music", "data", "forms"]);
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(files).map((issue) => ({ issue }));
}
type Props = { params: Promise<{ issue: string }> };
export async function generateMetadata({ params }: Props) {
  const { issue } = await params;
  return {
    title: issues.find((i) => i.slug === issue)?.name + " · Raster Motion",
  };
}
export default async function Issue({ params }: Props) {
  const { issue } = await params;
  if (!Object.hasOwn(files, issue)) notFound();
  const names = [
    files[issue] + ".tsx",
    ...(issue === "gesture" ? ["gesture-physics.ts"] : []),
    ...(issue === "grid" ? ["grid-math.ts"] : []),
    ...(issue === "color" ? ["color-science.ts"] : []),
    ...(issue === "time" ? ["time-rhythm.ts"] : []),
    ...(issue === "feedback" ? ["feedback-machine.ts"] : []),
    "Art.tsx",
    "Controls.tsx",
    ...(withScore.has(issue) ? ["Score.tsx"] : []),
    "series.css",
    files[issue] + ".css",
    ...(issue === "photography" ? ["markdown/Lightbox.tsx"] : []),
  ];
  const code = await Promise.all(
    names.map(async (name) => ({
      name,
      source: await readFile(process.cwd() + "/src/app/topics/" + name, "utf8"),
    })),
  );
  const animated = "@/components/demos/AnimatedValue";
  if (code[0].source.includes(animated)) {
    code[0].source = code[0].source.replace(animated, "./AnimatedValue");
    code.push({
      name: "AnimatedValue.tsx",
      source: await readFile(
        process.cwd() + "/src/components/demos/AnimatedValue.tsx",
        "utf8",
      ),
    });
  }
  return <Workbench key={issue} slug={issue} files={code} />;
}
