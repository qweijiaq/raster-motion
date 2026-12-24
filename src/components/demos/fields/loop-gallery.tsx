"use client";
import React, { useEffect, useRef, useState } from "react";
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const cn = lang === "zh",
    alt = sceneId === "mono";
  const [os, setOs] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setOs(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const ms = os || reducedMotion ? 0 : (params.duration ?? 400) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.36,.04,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const originals = [
    "/plates/ridge.jpg",
    "/plates/sea.jpg",
    "/plates/glacier.jpg",
  ];
  const names = cn ? ["山脊", "潮汐", "冰川"] : ["Ridge", "Tide", "Glacier"];
  const [page, turnPage] = useState(0);
  const album = [
    ...originals,
    "/plates/lake.jpg",
    "/plates/hills.jpg",
    "/plates/valley.jpg",
    "/plates/museum.jpg",
    "/plates/tower.jpg",
    "/plates/home.jpg",
  ];
  const images =
    sceneId === "stress"
      ? Array.from({ length: 60 }, (_, i) => album[i % album.length])
      : originals;
  const captions = images.map((_, i) =>
    images.length > 3
      ? t("图版 ", "Plate ") +
        String(i + 1).padStart(2, "0") +
        " / " +
        images.length
      : names[i],
  );
  const [single, setSingle] = useState(false);
  const trigger = useRef(0),
    closeButton = useRef<HTMLButtonElement>(null);
  const views = single ? images.slice(0, 1) : images;
  const active = n - 1;
  const many = views.length > 3;
  const first = page * 3;
  const pages = Math.ceil(views.length / 3);
  const visible =
    n && many
      ? [
          (active - 1 + views.length) % views.length,
          active,
          (active + 1) % views.length,
        ]
      : views.slice(first, first + 3).map((_, j) => j + first);
  const [step, direction] = useState(0);
  function cycle(delta: number) {
    if (!n || single) return;
    direction(delta);
    N((prev) => 1 + ((prev - 1 + delta + views.length) % views.length));
  }
  function shut() {
    direction(0);
    if (many) {
      turnPage(Math.floor(active / 3));
      trigger.current = active % 3;
    }
    N(0);
    if (!box.current?.closest("[inert]"))
      requestAnimationFrame(() =>
        box.current
          ?.querySelectorAll<HTMLButtonElement>("[data-print]")
          [trigger.current]?.focus({ preventScroll: true }),
      );
  }
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        ref={box}
        className="rm-field"
        data-study="loop-gallery"
        data-folio="desk "
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div
            onKeyDown={(e) => {
              if (!n) {
                if (
                  many &&
                  ["Home", "End", "ArrowRight", "ArrowLeft"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? views.length - 1
                        : (Number(
                            (e.target as HTMLElement).dataset.print ?? first,
                          ) +
                            (e.key === "ArrowLeft" ? -1 : 1) +
                            views.length) %
                          views.length;
                  turnPage(Math.floor(next / 3));
                  requestAnimationFrame(() =>
                    box.current
                      ?.querySelector<HTMLElement>(
                        '[data-print="' + next + '"]',
                      )
                      ?.focus({ preventScroll: true }),
                  );
                }
                return;
              }
              if (e.key === "Escape") {
                e.stopPropagation();
                e.preventDefault();
                shut();
              } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                cycle(e.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <div
              style={{
                height: "47cqw",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {visible.map((i, j) => {
                const src = views[i];
                const current = active === i;
                const other =
                  (i - active + views.length) % views.length === 1 ? 1 : -1;
                const left = n
                  ? current
                    ? 0
                    : other * 85
                  : single
                    ? 25
                    : 28.5 * j;
                return (
                  <button
                    key={i}
                    data-print={i}
                    tabIndex={n ? -1 : 0}
                    aria-label={captions[i]}
                    aria-hidden={!!n && !current}
                    onClick={(e) => {
                      if (n) {
                        shut();
                        return;
                      }
                      trigger.current = j;
                      N(i + 1);
                      if (e.isTrusted)
                        requestAnimationFrame(() =>
                          closeButton.current?.focus({ preventScroll: true }),
                        );
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: n ? "84cqw" : single ? "34cqw" : "27cqw",
                      height: "47cqw",
                      zIndex: current ? 2 : 0,
                      transform: "translateX(" + left + "cqw)",
                      opacity: n && !current ? 0 : 1,
                      transition:
                        "width " +
                        curve +
                        ", transform " +
                        curve +
                        ", opacity " +
                        (step ? ms * 0.75 : ms * 0.48) +
                        "ms",
                      overflow: "hidden",
                      cursor: n ? "zoom-out" : "zoom-in",
                    }}
                  >
                    <img
                      src={src}
                      alt={captions[i]}
                      draggable={false}
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: 0,
                        transform: "translateX(-50%)",
                        width: "84cqw",
                        maxWidth: "none",
                        height: "47cqw",
                        objectFit: "cover",
                        filter: "grayscale(1) contrast(1.1)",
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <div style={{ ...row, marginTop: "3cqw", height: "9cqw" }}>
              <b aria-live="polite" style={{ fontSize: "4cqw" }}>
                {n
                  ? captions[active]
                  : many
                    ? first +
                      1 +
                      "–" +
                      Math.min(first + 3, views.length) +
                      " / " +
                      views.length
                    : t("北纬 64°", "64° North")}
              </b>
              {n ? (
                <div style={{ ...row, gap: "3cqw" }}>
                  {!single && (
                    <>
                      <button
                        style={{ fontSize: "5cqw", width: "8cqw" }}
                        aria-label={t("上一张", "Previous")}
                        data-prev-photo
                        onClick={() => cycle(-1)}
                      >
                        ←
                      </button>
                      {!many && (
                        <span>
                          {String(n).padStart(2, "0")} /{" "}
                          {String(views.length).padStart(2, "0")}
                        </span>
                      )}
                      <button
                        style={{
                          fontSize: "5cqw",
                          width: "8cqw",
                          textAlign: "right",
                        }}
                        aria-label={t("下一张", "Next")}
                        onClick={() => cycle(1)}
                      >
                        →
                      </button>
                    </>
                  )}
                  <button
                    data-close-photo
                    ref={closeButton}
                    style={{ ...control, marginLeft: "3cqw" }}
                    onClick={shut}
                  >
                    {t("收起", "Close")}
                  </button>
                </div>
              ) : many ? (
                <div style={{ ...row, gap: "3cqw" }}>
                  <button
                    style={{ ...control, width: "10cqw" }}
                    aria-label={t("上一组", "Previous group")}
                    disabled={!page}
                    onClick={() => turnPage(page - 1)}
                  >
                    ←
                  </button>
                  <button
                    style={{ ...control, width: "10cqw" }}
                    aria-label={t("下一组", "Next group")}
                    disabled={page === pages - 1}
                    onClick={() => turnPage(page + 1)}
                  >
                    →
                  </button>
                </div>
              ) : (
                <button
                  aria-pressed={single}
                  onClick={() => setSingle(!single)}
                  style={control}
                >
                  {single
                    ? t("查看全部", "View all")
                    : t("只看一张", "Single print")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
