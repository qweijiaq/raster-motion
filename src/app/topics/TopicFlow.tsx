"use client";
import React, { useEffect } from "react";

export function TopicChapterLead({
  no,
  title,
  summary,
}: {
  no: string;
  title: string;
  summary: string;
}) {
  return (
    <header className="topic-chapter-lead">
      <div className="topic-chapter-title">
        <small>{no}</small>
        <h3>{title}</h3>
      </div>
      <p>{summary}</p>
    </header>
  );
}

export function useChapterScrollSpy(
  enabled: boolean,
  prefix: string,
  count: number,
  onActive: (index: number) => void,
) {
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const nodes = Array.from({ length: count }, (_, i) =>
      document.getElementById(`${prefix}-ch-${i}`),
    ).filter((el): el is HTMLElement => !!el);
    if (!nodes.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - 140) -
              Math.abs(b.boundingClientRect.top - 140),
          );
        if (!visible.length) return;
        const idx = Number(visible[0].target.getAttribute("data-chapter"));
        if (!Number.isNaN(idx)) onActive(idx);
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: [0, 0.25] },
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [enabled, prefix, count, onActive]);
}

export function scrollToTopicChapter(
  prefix: string,
  index: number,
  reducedMotion = false,
) {
  const el = document.getElementById(`${prefix}-ch-${index}`);
  if (!el) return;
  el.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}
