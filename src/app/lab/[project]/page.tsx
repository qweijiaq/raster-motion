import { notFound } from "next/navigation";
import { Lab } from "@/components/lab/Lab";
const projects = [
  "reading-notes",
  "knowledge-graph",
  "folio",
  "moyu-desk",
  "english-penpal",
  "denghuo",
];
export function generateStaticParams() {
  return projects.map((project) => ({ project }));
}
export default async function Project({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project } = await params;
  if (!projects.includes(project)) notFound();
  return <Lab key={project} project={project} />;
}
