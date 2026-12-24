import Link from "next/link";
import { Print } from "@/app/topics/Art";
import "@/app/topics/series.css";
import { issues, recipes } from "@/app/topics/issues";
import { recipes as markdown } from "@/app/topics/markdown/catalog";
const aliases: Record<string, string> = {
  markdown: "md 排版 文章 文档",
  forms: "预约 票务 form",
  music: "播放 音频 audio",
  photography: "photo 图片",
  data: "图表 chart",
  anatomy: "运动 缓动 回弹 弹簧 过冲 减少动效 motion easing reduced-motion",
};
export function topicMatches(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return issues.flatMap((i) => {
    const full = [
      i.name,
      i.kind,
      i.en,
      i.slug,
      ...aliases[i.slug].split(" "),
    ].some(
      (v) =>
        v.toLowerCase() === q || (q.length >= 2 && v.toLowerCase().includes(q)),
    );
    const labels =
      i.slug === "markdown"
        ? markdown.map((x) => x[1])
        : recipes[i.slug].map((x) => x[0]);
    const n = labels.findIndex((t) => t.toLowerCase().includes(q));
    return full || n >= 0
      ? [
          {
            ...i,
            count: labels.length,
            sub: full ? "" : labels[n],
            url: "/topics/" + i.slug + (full ? "" : "#study-" + (n + 1)),
          },
        ]
      : [];
  });
}
export function TopicMatches({ query, zh }: { query: string; zh: boolean }) {
  const list = topicMatches(query);
  return list.length ? (
    <div className="topic-results">
      {list.map((i) => (
        <Link key={i.slug} href={i.url} prefetch={false}>
          <Print slug={i.slug} />
          <span>
            <small>
              {zh ? "专题" : "Topic"} {i.no}　{i.count}{" "}
              {zh ? "项拆解" : "studies"}
            </small>
            <strong>
              {zh ? i.kind + " · " + i.name : i.en}
              {i.sub ? " / " + i.sub : ""} ↗
            </strong>
            {zh && !i.sub && <small className="overview">{i.intro}</small>}
          </span>
        </Link>
      ))}
    </div>
  ) : null;
}
