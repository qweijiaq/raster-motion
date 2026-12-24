"use client";
import Link from "next/link";
import { issues } from "./issues";
import { Print } from "./Art";
import { usePreferences } from "@/lib/preferences";
import "./series.css";
export default function Topics() {
  const cn = usePreferences().lang === "zh";
  return (
    <main className="frame series issue-index">
      <h1>
        {cn ? "专题" : "Topics"}
        <sup>{String(issues.length).padStart(2, "0")}</sup>
      </h1>
      <div className="issue-grid">
        {issues.map((item) => (
          <Link key={item.no} href={"/topics/" + item.slug} prefetch={false}>
            <Print slug={item.slug} />
            <div className="issue-card-meta">
              <div className="issue-card-head">
                <small>{item.no}</small>
                <h2>{cn ? item.name : item.en}</h2>
                <span>
                  {cn
                    ? item.kind
                    : item.slug === "markdown"
                      ? "Markdown"
                      : "Chinese demo"}{" "}
                  ↗
                </span>
              </div>
              {cn && <p className="issue-card-intro">{item.intro}</p>}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
