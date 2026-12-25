"use client";
import React, { useState } from "react";

export function ReviewReturnCardDemo({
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

  return (
    <div
      data-craft="review-return-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>{t("校对清单", "Proofs")}　02</small>
        <div className="row">
          <strong>{t("冬日来信", "Winter letter")}</strong>
          <small className="appear" key={n}>
            {on ? t("完成", "Done") : t("校对中", "In review")}
          </small>
        </div>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div>{t("下一篇", "Up next")}　03</div>
          </div>
        </div>
        <div className="fold" data-show={!on}>
          <div>
            <p className="reader">
              {t("今年的第一场雪迟到了。", "The first snow came late.")}
            </p>
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("重开校对", "Reopen") : t("完成校对", "Finish")}
      </button>
    </div>
  );
}
