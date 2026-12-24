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
};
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
    ...(issue === "anatomy" ? [] : ["Score.tsx"]),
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
