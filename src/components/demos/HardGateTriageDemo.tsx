"use client";
import React, { useMemo, useState } from "react";

type Gate = { id: string; zh: string; en: string };
type CardItem = {
  id: string;
  zh: string;
  en: string;
  score: number;
  pass: boolean[];
};

const GATES: Gate[] = [
  { id: "pain", zh: "刚需痛点", en: "Real pain" },
  { id: "pay", zh: "付费明确", en: "Paid" },
  { id: "native", zh: "桌面原生", en: "Native" },
  { id: "gap", zh: "竞品通病", en: "Gap" },
  { id: "mvp", zh: "一周验证", en: "1w MVP" },
];

const CARDS: CardItem[] = [
  { id: "c1", zh: "MoyuDesk", en: "MoyuDesk", score: 31, pass: [true, true, true, true, true] },
  { id: "c2", zh: "Revive 暗房", en: "Revive", score: 29, pass: [true, false, true, true, true] },
  { id: "c3", zh: "Curio 奇珍柜", en: "Curio", score: 26, pass: [true, true, true, false, true] },
  { id: "c4", zh: "WordSeed", en: "WordSeed", score: 24, pass: [true, true, false, true, true] },
  { id: "c5", zh: "SnippetBox", en: "SnippetBox", score: 19, pass: [true, false, false, false, true] },
];

type Verdict = "pending" | "build" | "watch" | "drop";
type Filter = "all" | "build" | "watch" | "veto";

export function HardGateTriageDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 300,
  strictness = 3,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  strictness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [hardGates, setHardGates] = useState<boolean[]>(() =>
    GATES.map((_, i) => i < Math.max(1, Math.min(5, strictness))),
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string>("c1");
  const [keepNotice, setKeepNotice] = useState(false);
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>({
    c1: "build",
    c2: "pending",
    c3: "watch",
    c4: "pending",
    c5: "pending",
  });

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));

  const vetoedIds = useMemo(() => {
    const s = new Set<string>();
    CARDS.forEach((c) => {
      if (c.pass.some((ok, i) => !ok && hardGates[i])) s.add(c.id);
    });
    return s;
  }, [hardGates]);

  const listFor = (f: Filter) =>
    CARDS.filter((c) => {
      const isVeto = vetoedIds.has(c.id);
      if (f === "veto") return isVeto;
      if (isVeto) return false;
      if (f === "all") return true;
      return verdicts[c.id] === f;
    });

  const list = listFor(filter);
  const activeCard = list.find((c) => c.id === selectedId) ?? list[0] ?? null;

  /** 复刻 idea-radar/web/triage.js B3 switchFilter：切换筛选时保留当前选中卡 */
  function switchFilter(next: Filter) {
    const beforeId = activeCard?.id;
    setFilter(next);
    const nextList = listFor(next);
    if (beforeId && nextList.some((c) => c.id === beforeId)) {
      setSelectedId(beforeId);
      setKeepNotice(true);
    } else {
      setSelectedId(nextList[0]?.id ?? "");
      setKeepNotice(false);
    }
  }

  function toggleGate(i: number) {
    setHardGates((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
    setKeepNotice(false);
  }

  return (
    <div
      className="rm-hgt"
      data-craft="hard-gate-triage"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-hgt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']){background:#111214;color:#F4F4F5}
        .hgt-gates{display:flex;gap:.9cqw;flex-wrap:nowrap;align-items:center}
        .hgt-gate{appearance:none;border:1px dashed rgba(24,24,27,.28);background:transparent;color:inherit;font-size:1.55cqw;font-weight:600;padding:.65cqw 1.25cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background var(--settle) ease,color var(--settle) ease,border-color var(--settle) ease}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-gate{border-color:rgba(255,255,255,.28)}
        .hgt-gate.is-hard{border-style:solid;border-color:#E0311F;background:#E0311F;color:#fff}
        .hgt-filters{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .hgt-tabs{display:flex;gap:.9cqw}
        .hgt-tabs button{appearance:none;border:0;background:rgba(24,24,27,.07);color:inherit;font-size:1.65cqw;font-weight:600;padding:.6cqw 1.6cqw;border-radius:99px;cursor:pointer;font-variant-numeric:tabular-nums;transition:background var(--settle) ease,color var(--settle) ease}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-tabs button{background:rgba(255,255,255,.08)}
        .hgt-tabs button[aria-pressed='true']{background:#18181B;color:#fff}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-tabs button[aria-pressed='true']{background:#F4F4F5;color:#111214}
        .hgt-stat{font:600 1.55cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.7;font-variant-numeric:tabular-nums;white-space:nowrap}
        .hgt-desk{flex:1;min-height:0;display:grid;grid-template-columns:.92fr 1.08fr;gap:2.2cqw}
        .hgt-queue{display:grid;gap:1cqw;align-content:start}
        .hgt-row{appearance:none;border:1px solid rgba(24,24,27,.1);background:#fff;color:inherit;border-radius:1.3cqw;padding:1.4cqw 1.8cqw;display:flex;align-items:center;justify-content:space-between;gap:1cqw;cursor:pointer;text-align:left;transition:border-color var(--settle) ease,background-color var(--settle) ease}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-row{background:#18191D;border-color:rgba(255,255,255,.1)}
        .hgt-row.is-sel{border-color:#18181B;box-shadow:inset 3px 0 0 #E0311F}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-row.is-sel{border-color:#F4F4F5}
        .hgt-row-n{font-size:1.85cqw;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .hgt-row-s{font:700 1.65cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;display:flex;align-items:center;gap:1cqw}
        .hgt-pill{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#A1A1AA}
        .hgt-pill.is-build{background:#15803D}
        .hgt-pill.is-watch{background:#D97706}
        .hgt-pill.is-drop{background:#E0311F}
        .hgt-empty{padding:4cqw 2cqw;font-size:1.7cqw;opacity:.65;text-align:center}
        .hgt-card{background:#fff;border:1px solid rgba(24,24,27,.12);border-radius:1.8cqw;padding:2.6cqw;display:flex;flex-direction:column;justify-content:flex-start;gap:2.2cqw}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-card{background:#18191D;border-color:rgba(255,255,255,.12)}
        .hgt-c-head{display:flex;align-items:baseline;justify-content:space-between}
        .hgt-c-title{font-size:2.6cqw;font-weight:750}
        .hgt-c-score{font:700 1.9cqw/1 ui-monospace,SFMono-Regular,monospace;color:#E0311F;font-variant-numeric:tabular-nums}
        .hgt-matrix{display:grid;gap:1.1cqw}
        .hgt-m-row{display:flex;align-items:center;justify-content:space-between;font-size:1.7cqw}
        .hgt-m-tag{font:700 1.45cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.35cqw 1cqw;border-radius:99px}
        .hgt-m-tag.is-ok{background:rgba(21,128,61,.12);color:#15803D}
        .hgt-m-tag.is-hard-no{background:#E0311F;color:#fff}
        .hgt-m-tag.is-soft-no{background:rgba(217,119,6,.16);color:#B45309}
        .hgt-actions{display:flex;gap:1cqw;flex-wrap:nowrap;margin-top:auto}
        .hgt-actions button{appearance:none;flex:1;border:1px solid rgba(24,24,27,.16);background:transparent;color:inherit;font-size:1.7cqw;font-weight:650;padding:.8cqw 1cqw;border-radius:99px;cursor:pointer;transition:background var(--settle) ease,color var(--settle) ease}
        :is([data-theme='dark'] .rm-hgt,.rm-hgt[data-dark='true']) .hgt-actions button{border-color:rgba(255,255,255,.18)}
        .hgt-actions button.is-on-build{background:#15803D;color:#fff;border-color:#15803D}
        .hgt-actions button.is-on-watch{background:#D97706;color:#fff;border-color:#D97706}
        .hgt-actions button.is-on-drop{background:#E0311F;color:#fff;border-color:#E0311F}
        .hgt-actions .hgt-undo{flex:0 0 auto;padding:.8cqw 1.6cqw}
        .hgt-foot{font:500 1.55cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.68;display:flex;justify-content:space-between}
      `}</style>

      <div className="hgt-gates" role="group" aria-label={lang === "zh" ? "五关硬软判据开关" : "Hard/soft gate switches"}>
        {GATES.map((g, i) => (
          <button
            key={g.id}
            type="button"
            className={"hgt-gate" + (hardGates[i] ? " is-hard" : "")}
            aria-pressed={hardGates[i]}
            onClick={() => toggleGate(i)}
          >
            {hardGates[i] ? "硬·" : "软·"}
            {lang === "zh" ? g.zh : g.en}
          </button>
        ))}
      </div>

      <div className="hgt-filters">
        <div className="hgt-tabs" role="group" aria-label={lang === "zh" ? "队列筛选" : "Queue filter"}>
          <button type="button" aria-pressed={filter === "all"} onClick={() => switchFilter("all")}>
            {lang === "zh" ? "全部" : "All"} {listFor("all").length}
          </button>
          <button type="button" aria-pressed={filter === "build"} onClick={() => switchFilter("build")}>
            {lang === "zh" ? "做" : "Build"} {listFor("build").length}
          </button>
          <button type="button" aria-pressed={filter === "watch"} onClick={() => switchFilter("watch")}>
            {lang === "zh" ? "观" : "Watch"} {listFor("watch").length}
          </button>
          <button type="button" aria-pressed={filter === "veto"} onClick={() => switchFilter("veto")}>
            {lang === "zh" ? "否决" : "Veto"} {listFor("veto").length}
          </button>
        </div>
        <span className="hgt-stat">
          {lang === "zh" ? `存活 ${CARDS.length - vetoedIds.size} / 5` : `${CARDS.length - vetoedIds.size} / 5 live`}
        </span>
      </div>

      <div className="hgt-desk">
        <div className="hgt-queue">
          {list.length === 0 ? (
            <div className="hgt-empty">
              {lang === "zh" ? "此筛选下无卡片" : "No cards in view"}
            </div>
          ) : (
            list.map((c) => (
              <button
                key={c.id}
                type="button"
                className={"hgt-row" + (activeCard?.id === c.id ? " is-sel" : "")}
                onClick={() => {
                  setSelectedId(c.id);
                  setKeepNotice(false);
                }}
              >
                <span className="hgt-row-n">{lang === "zh" ? c.zh : c.en}</span>
                <span className="hgt-row-s">
                  {c.score}
                  <span className={"hgt-pill is-" + verdicts[c.id]} />
                </span>
              </button>
            ))
          )}
        </div>

        <div className="hgt-card">
          {activeCard ? (
            <>
              <div className="hgt-c-head">
                <span className="hgt-c-title">{lang === "zh" ? activeCard.zh : activeCard.en}</span>
                <span className="hgt-c-score">{activeCard.score} / 38</span>
              </div>
              <div className="hgt-matrix">
                {GATES.map((g, i) => {
                  const ok = activeCard.pass[i];
                  const hard = hardGates[i];
                  return (
                    <div key={g.id} className="hgt-m-row">
                      <span>{lang === "zh" ? g.zh : g.en}</span>
                      <span
                        className={
                          "hgt-m-tag " + (ok ? "is-ok" : hard ? "is-hard-no" : "is-soft-no")
                        }
                      >
                        {ok
                          ? lang === "zh"
                            ? "通过"
                            : "PASS"
                          : hard
                            ? lang === "zh"
                              ? "硬·否决"
                              : "HARD NO"
                            : lang === "zh"
                              ? "软·提示"
                              : "SOFT"}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="hgt-actions">
                <button
                  type="button"
                  className={verdicts[activeCard.id] === "build" ? "is-on-build" : ""}
                  onClick={() => setVerdicts((v) => ({ ...v, [activeCard.id]: "build" }))}
                >
                  {lang === "zh" ? "做" : "Build"}
                </button>
                <button
                  type="button"
                  className={verdicts[activeCard.id] === "watch" ? "is-on-watch" : ""}
                  onClick={() => setVerdicts((v) => ({ ...v, [activeCard.id]: "watch" }))}
                >
                  {lang === "zh" ? "观" : "Watch"}
                </button>
                <button
                  type="button"
                  className={verdicts[activeCard.id] === "drop" ? "is-on-drop" : ""}
                  onClick={() => setVerdicts((v) => ({ ...v, [activeCard.id]: "drop" }))}
                >
                  {lang === "zh" ? "毙" : "Drop"}
                </button>
                <button
                  type="button"
                  className="hgt-undo"
                  aria-label={lang === "zh" ? "撤销裁决" : "Undo"}
                  onClick={() => setVerdicts((v) => ({ ...v, [activeCard.id]: "pending" }))}
                >
                  ↺
                </button>
              </div>
            </>
          ) : (
            <div className="hgt-empty">
              {lang === "zh" ? "点上方红色硬判据可松绑释放卡片" : "Toggle a hard gate above to un-veto"}
            </div>
          )}
        </div>
      </div>

      <div className="hgt-foot">
        <span>
          {keepNotice
            ? lang === "zh"
              ? "B3 保活生效：已保留当前选中卡片"
              : "Selection preserved across filter"
            : lang === "zh"
              ? "点击顶部关卡切换「硬·否决 / 软·提示」"
              : "Tap top gates to toggle Hard / Soft"}
        </span>
        <span>{hardGates.filter(Boolean).length} hard gates</span>
      </div>
    </div>
  );
}
