"use client";
import React, { useState, useRef, useEffect, useId } from "react";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const focus = (node: HTMLElement | null | undefined) => {
    if (!box.current?.closest("[inert]")) node?.focus({ preventScroll: true });
  };
  const flow = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "3cqw",
  };
  const action: React.CSSProperties = {
    background: ink,
    color: bg,
    padding: "2.5cqw 5cqw",
    borderRadius: ".8cqw",
    fontWeight: 550,
  };
  const panel: React.CSSProperties = {
    background: "var(--rm-panel)",
    borderRadius: ".8cqw",
    padding: "4cqw",
  };
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

  const rows =
    sceneId === "stress"
      ? cn
        ? [
            "纸张与克重",
            "装订方法",
            "裁切尺寸",
            "印刷色差",
            "封面工艺",
            "库存状态",
            "补货计划",
            "海外配送",
            "包装说明",
            "订单修改",
            "发票补开",
            "售后服务",
          ]
        : [
            "Paper",
            "Binding",
            "Trim size",
            "Print color",
            "Cover",
            "Stock",
            "Restocks",
            "Delivery",
            "Packaging",
            "Orders",
            "Receipts",
            "Returns",
          ]
      : cn
        ? ["纸张", "装订", "尺寸"]
        : ["Paper", "Binding", "Dimensions"];
  const answers = cn
    ? [
        "内页使用 120 克本白书纸。自然光下略偏暖，铅笔容易落色，背面的字也不容易透出来。",
        "书脊采用锁线平装，翻到中段可以摊平。第一次打开时，沿着书脊从两侧各翻几页，避免用力按压。",
        "成品宽 148 毫米，高 210 毫米。书口另留了 12 毫米空白，方便读者在页边写字。",
        "不同批次的纸张会影响墨色。确认颜色前，请在自然光下对照纸样。",
        "封面保留纸的纹理，书名压凹，不覆亮膜。",
        "不同版本分别计数，缺货的版本会在书名下标出。",
        "下一批印刷日期确定后，会同步更新库存说明。",
        "寄往海外的包裹按目的地和实际重量计费。",
        "书角加纸护套，外层使用瓦楞纸。",
        "发货前可在订单页修改收件信息。",
        "可在订单详情里核对抬头并重新下载。",
        "收到书后如果发现缺页或倒装，先拍下封底版次和出错的跨页。打开订单，选择有问题的那本书，附上照片和页码。整套购买的书只需寄回有问题的一册。若是收到的书与订单不符，请同时拍下外包装上的书名标签，方便核对版次。确认换书后，进度会更新在原订单里。换书前记得取出夹在书里的票根、明信片和便签。",
      ]
    : [
        "The paper is warm white, 120 gsm, and takes pencil well.",
        "Thread sewn to open flat.",
        "148 × 210 mm after trimming.",
        "Check a proof in daylight.",
        "Uncoated cover with a debossed title.",
        "Stocks are counted per edition.",
        "Next printing dates appear here.",
        "Shipping depends on destination.",
        "Corners are protected.",
        "Edit before dispatch.",
        "Download from your order.",
        "For missing or inverted pages, photograph the edition and the affected spread. Select the book in your order, attach the photos and note the page numbers. For a set, only return the affected volume. If the title differs from the order, include the label on the wrapping so we can check the edition. Track your replacement in the original order. Remove notes and bookmarks first.",
      ];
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
        data-study="faq-panel"
        data-folio="board"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div
          className="question-list"
          style={{
            width: "79%",
            fontSize: "3.8cqw",
            maxHeight: "62cqw",
            overflowY: "auto",
            overscrollBehavior: "contain",
          }}
        >
          {rows.map((v, i) => {
            const on = n === i + 1;
            return (
              <div key={i}>
                <button
                  style={{
                    ...row,
                    width: "100%",
                    minHeight: "13cqw",
                    textAlign: "left",
                    fontWeight: 600,
                  }}
                  aria-expanded={on}
                  aria-controls={id + i}
                  onClick={(e) => {
                    N(on ? 0 : i + 1);
                    const btn = e.currentTarget;
                    if (!on)
                      requestAnimationFrame(() => {
                        const region =
                          btn.closest<HTMLElement>(".question-list")!;
                        if (!ms && sceneId === "stress")
                          region.scrollTop +=
                            btn.getBoundingClientRect().top -
                            region.getBoundingClientRect().top;
                        else
                          btn.scrollIntoView({
                            block: "nearest",
                            behavior: "instant",
                          });
                      });
                  }}
                >
                  {v}
                  <svg
                    width="4cqw"
                    viewBox="0 0 16 16"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path d="M1 8H15" />
                    <path
                      d="M8 1V15"
                      style={{
                        transformOrigin: "center",
                        transform: on ? "rotate(90deg)" : "none",
                        transition: "transform " + flow,
                      }}
                    />
                  </svg>
                </button>
                <div
                  id={id + i}
                  onTransitionEnd={(e) => {
                    if (on && e.propertyName === "grid-template-rows") {
                      const el = e.currentTarget,
                        list = el.closest(".question-list")!;
                      const r =
                          el.previousElementSibling!.getBoundingClientRect(),
                        l = list.getBoundingClientRect();
                      if (
                        r.top < l.top ||
                        el.getBoundingClientRect().bottom > l.bottom
                      )
                        list.scrollTop += r.top - l.top;
                    }
                  }}
                  inert={!on}
                  style={{
                    display: "grid",
                    gridTemplateRows: on ? "1fr" : "0fr",
                    opacity: on ? 1 : 0,
                    transition: on
                      ? "grid-template-rows var(--dur) cubic-bezier(.22,1,.36,1), opacity " +
                        ms * 0.8 +
                        "ms ease-out"
                      : "grid-template-rows " +
                        ms * 0.78 +
                        "ms cubic-bezier(.32,.72,0,1), opacity " +
                        ms * 0.52 +
                        "ms ease-out",
                  }}
                >
                  <div style={{ overflow: "hidden", color: dim }}>
                    <p
                      tabIndex={sceneId === "stress" && on ? 0 : undefined}
                      style={{
                        maxHeight: "33cqw",
                        whiteSpace: "pre-line",
                        overflowY: "auto",
                        overflowWrap: "anywhere",
                        paddingBottom: "4cqw",
                        translate: on ? "0 0" : "0 -1.6cqw",
                        transition: "translate " + flow,
                      }}
                    >
                      {sceneId === "stress"
                        ? i === 0
                          ? t(
                              "内页用 120 克本白书纸，封面用 250 克未涂布纸。这里的克重指每平方米纸张的重量。\n\n内页略带暖色，摸上去有轻微的纹理，适合用铅笔做批注。\n\n如果习惯用钢笔，可以先在书末的空白页试一笔，等墨水干透后翻到背面，看看有没有洇透。",
                              "The text is printed on 120 gsm warm white paper, with a 250 gsm uncoated cover. The weight is measured per square metre.\n\nThe soft grain takes pencil well.\n\nTest your fountain pen on the blank endpaper first. Let the ink dry, then turn the page to check for bleed-through.",
                            )
                          : answers[i]
                        : [
                            t("120 克本白书纸", "120 gsm natural paper"),
                            t("锁线平装，可平摊", "Thread sewn, opens flat"),
                            "148 × 210 mm",
                          ][i]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
