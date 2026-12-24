import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import { issues } from "../issues";
import Workbench from "../Workbench";
import "../series.css";
const files: Record<string, string> = {
  photography: "Photography",
  music: "Music",
  anatomy: "Anatomy",
  data: "Report",
  forms: "Booking",
  grid: "GridLab",
  color: "ColorLab",
  time: "TimeLab",
  depth: "DepthLab",
  gesture: "GestureLab",
  feedback: "FeedbackLab",
  scroll: "ScrollLab",
  cards: "CardsLab",
  navigation: "NavLab",
  loading: "LoadingLab",
  spring: "SpringLab",
  typography: "TypeLab",
  icons: "IconsLab",
  overlays: "OverlaysLab",
  lists: "ListsLab",
  search: "SearchLab",
  charts: "ChartsLab",
  a11y: "A11yLab",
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
  return <Workbench key={issue} slug={issue} files={code} />;
}
