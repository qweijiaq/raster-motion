"use client";
import React, { useState } from "react";

export function DraftSavedToastDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);
  const on = n === 1;
  React.useEffect(() => {
    if (!on) return;
    const id = setTimeout(() => setN(0), 1750);
    return () => clearTimeout(id);
  }, [on]);
  return (
    <div
      data-craft="draft-saved-toast"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>{t("草稿", "Draft")} 03</small>
        <p className="reader">
          {t(
            "雨停了。街上只剩风声。",
            "The rain stops. Only the wind remains.",
          )}
        </p>
      </section>
      <div
        className="float message"
        role="status"
        style={{
          bottom: "5cqw",
          transform: on ? "none" : "translateY(3cqw)",
          opacity: on ? 1 : 0,
          pointerEvents: on ? "auto" : "none",
        }}
      >
        {on ? t("草稿已存", "Draft saved") : ""}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("再次编辑", "Edit again") : t("保存草稿", "Save")}
      </button>
    </div>
  );
}
