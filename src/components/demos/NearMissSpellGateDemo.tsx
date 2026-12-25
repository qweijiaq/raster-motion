"use client";
import React, { useState } from "react";

type WordCase = {
  word: string;
  zhCue: string;
  enCue: string;
  samples: Array<{ labelZh: string; labelEn: string; value: string }>;
};

const WORDS: WordCase[] = [
  {
    word: "ephemeral",
    zhCue: "「转瞬即逝的」· 长词 9 字母",
    enCue: "Lasting a very short time · 9 letters",
    samples: [
      { labelZh: "手滑 ephemral", labelEn: "Typo ephemral", value: "ephemral" },
      { labelZh: "拼对", labelEn: "Exact", value: "ephemeral" },
      { labelZh: "首字母错", labelEn: "1st char off", value: "aphemeral" },
    ],
  },
  {
    word: "rhythm",
    zhCue: "「节奏、韵律」· 中词 6 字母",
    enCue: "A strong regular repeated pattern · 6 letters",
    samples: [
      { labelZh: "手滑 rythym", labelEn: "Typo rythym", value: "rythym" },
      { labelZh: "手滑 rythm", labelEn: "Typo rythm", value: "rythm" },
      { labelZh: "拼对", labelEn: "Exact", value: "rhythm" },
    ],
  },
  {
    word: "grid",
    zhCue: "「网格」· 短词 4 字母（不放水）",
    enCue: "Framework of crossed lines · 4 letters",
    samples: [
      { labelZh: "差1位 grod", labelEn: "1-off grod", value: "grod" },
      { labelZh: "拼对", labelEn: "Exact", value: "grid" },
      { labelZh: "差1位 grad", labelEn: "1-off grad", value: "grad" },
    ],
  },
];

function normLetters(s: string): string {
  return s.toLowerCase().replace(/[^a-z]/g, "");
}

function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      dp[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

/** 精确移植 wordseed/web/src/lib/logic.ts 的 isNearMiss 判分规则 */
function checkSpell(input: string, target: string, maxDist: number) {
  const a = normLetters(input);
  const b = normLetters(target);
  const dist = editDistance(a, b);
  if (!a) return { status: "empty" as const, dist, reason: "empty" as const, limit: 0 };
  if (a === b) return { status: "exact" as const, dist: 0, reason: "exact" as const, limit: 0 };
  if (b.length <= 4) {
    return { status: "miss" as const, dist, reason: "short" as const, limit: 0 };
  }
  if (a[0] !== b[0]) {
    return { status: "miss" as const, dist, reason: "first" as const, limit: 0 };
  }
  const limit = b.length >= 8 ? maxDist : 1;
  if (dist <= limit) {
    return { status: "near" as const, dist, reason: "near" as const, limit };
  }
  return { status: "miss" as const, dist, reason: "far" as const, limit };
}

export function NearMissSpellGateDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 280,
  maxDist = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  maxDist?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState("ephemral");
  const [phase, setPhase] = useState<"ask" | "near" | "done">("near");
  const [accepted, setAccepted] = useState(false);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const item = WORDS[wordIdx];
  const verdict = checkSpell(text, item.word, maxDist);

  function evaluate(raw: string) {
    setText(raw);
    const r = checkSpell(raw, item.word, maxDist);
    if (r.status === "empty") return;
    if (r.status === "exact") {
      setAccepted(true);
      setPhase("done");
    } else if (r.status === "near") {
      setPhase("near");
    } else {
      setAccepted(false);
      setPhase("done");
    }
  }

  function pickWord(idx: number) {
    setWordIdx(idx);
    setText("");
    setPhase("ask");
    setAccepted(false);
  }

  const aNorm = normLetters(text);
  const bNorm = normLetters(item.word);
  const maxLen = Math.max(aNorm.length, bNorm.length);

  return (
    <div
      className="rm-nms"
      data-craft="near-miss-spell-gate"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-nms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']){background:#111214;color:#F4F4F5}
        .nms-top{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .nms-words{display:flex;gap:.9cqw}
        .nms-words button{appearance:none;border:1px solid rgba(24,24,27,.16);background:rgba(255,255,255,.78);color:inherit;font:600 1.65cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.7cqw 1.6cqw;border-radius:99px;cursor:pointer;transition:background var(--settle) ease,color var(--settle) ease}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-words button{border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
        .nms-words button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-words button[aria-pressed='true']{background:#F4F4F5;color:#111214;border-color:#F4F4F5}
        .nms-badge{font:700 1.5cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.68;font-variant-numeric:tabular-nums}
        .nms-card{flex:1;min-height:0;background:#fff;border:1px solid rgba(24,24,27,.12);border-radius:1.8cqw;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;gap:2cqw}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-card{background:#18191D;border-color:rgba(255,255,255,.14)}
        .nms-cue{font-size:2cqw;font-weight:600;opacity:.82}
        .nms-input-row{display:flex;gap:1.4cqw;align-items:center}
        .nms-input{flex:1;min-width:0;border:1px solid rgba(24,24,27,.2);background:#FAFAF7;color:#18181B;border-radius:1.2cqw;padding:1.4cqw 2cqw;font:650 2.4cqw/1.1 ui-monospace,SFMono-Regular,monospace;user-select:text;-webkit-user-select:text;outline:none}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-input{background:#111214;color:#F4F4F5;border-color:rgba(255,255,255,.22)}
        .nms-input:focus{border-color:#E0311F}
        .nms-submit{appearance:none;border:0;background:#18181B;color:#fff;font-size:1.8cqw;font-weight:650;padding:1.5cqw 2.4cqw;border-radius:1.2cqw;cursor:pointer;white-space:nowrap}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-submit{background:#F4F4F5;color:#111214}
        .nms-samples{display:flex;gap:1cqw;flex-wrap:wrap}
        .nms-samples button{appearance:none;border:1px dashed rgba(24,24,27,.24);background:transparent;color:inherit;font-size:1.55cqw;font-weight:600;padding:.55cqw 1.4cqw;border-radius:99px;cursor:pointer}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-samples button{border-color:rgba(255,255,255,.24)}
        .nms-samples button:hover{border-style:solid;border-color:#E0311F;color:#E0311F}
        .nms-near{border-radius:1.4cqw;padding:2.2cqw;background:rgba(217,119,6,.1);border:1px solid rgba(217,119,6,.36);display:grid;gap:1.5cqw}
        .nms-near-t{font-size:2cqw;font-weight:700;color:#B45309}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-near-t{color:#FBBF24}
        .nms-diff{display:flex;gap:.5cqw;font:700 2.4cqw/1.2 ui-monospace,SFMono-Regular,monospace;align-items:center}
        .nms-ch{display:inline-grid;place-items:center;min-width:2.7cqw;height:3.2cqw;border-radius:.6cqw;background:rgba(24,24,27,.07)}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-ch{background:rgba(255,255,255,.1)}
        .nms-ch.is-err{background:#E0311F;color:#fff}
        .nms-done{border-radius:1.4cqw;padding:2.2cqw;display:grid;gap:1.2cqw;border:1px solid rgba(24,24,27,.14)}
        .nms-done.is-ok{background:rgba(21,128,61,.1);border-color:rgba(21,128,61,.35);color:#15803D}
        :is([data-theme='dark'] .rm-nms,.rm-nms[data-dark='true']) .nms-done.is-ok{color:#4ADE80}
        .nms-done.is-no{background:rgba(224,49,31,.09);border-color:rgba(224,49,31,.35);color:#E0311F}
        .nms-btns{display:flex;gap:1.2cqw}
        .nms-btns button{appearance:none;border:1px solid rgba(24,24,27,.18);background:#fff;color:#18181B;font-size:1.65cqw;font-weight:650;padding:.75cqw 2cqw;border-radius:99px;cursor:pointer}
        .nms-btns button.is-main{background:#18181B;color:#fff;border-color:#18181B}
        .nms-foot{font:500 1.55cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.68;display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}
      `}</style>

      <div className="nms-top">
        <div className="nms-words" role="group" aria-label={lang === "zh" ? "选择测试词" : "Choose word"}>
          {WORDS.map((w, i) => (
            <button
              key={w.word}
              type="button"
              aria-pressed={i === wordIdx}
              onClick={() => pickWord(i)}
            >
              {w.word}
            </button>
          ))}
        </div>
        <span className="nms-badge">
          len={item.word.length} · maxD={item.word.length <= 4 ? 0 : item.word.length >= 8 ? maxDist : 1}
        </span>
      </div>

      <div className="nms-card">
        <div className="nms-cue">{lang === "zh" ? item.zhCue : item.enCue}</div>

        <div className="nms-input-row">
          <input
            className="nms-input"
            value={text}
            placeholder={lang === "zh" ? "输入英文拼写…" : "Type spelling…"}
            aria-label={lang === "zh" ? "英文拼写" : "Spelling input"}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setText(e.target.value);
              if (phase !== "ask") setPhase("ask");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) evaluate(text);
            }}
          />
          <button type="button" className="nms-submit" onClick={() => evaluate(text)}>
            {lang === "zh" ? "判分" : "Check"}
          </button>
        </div>

        <div className="nms-samples">
          {item.samples.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => evaluate(s.value)}
            >
              {lang === "zh" ? s.labelZh : s.labelEn}
            </button>
          ))}
        </div>

        {phase === "near" && (
          <div className="nms-near" role="status">
            <div className="nms-near-t">
              {lang === "zh" ? "是手滑，还是另一个词？" : "Typo or a different word?"}
            </div>
            <div className="nms-diff" aria-label={item.word}>
              {Array.from({ length: maxLen }, (_, i) => {
                const c = aNorm[i] || "·";
                const diff = aNorm[i] !== bNorm[i];
                return (
                  <span key={i} className={"nms-ch" + (diff ? " is-err" : "")}>
                    {c}
                  </span>
                );
              })}
              <span style={{ fontSize: "1.6cqw", opacity: 0.65, marginLeft: "1cqw" }}>
                → {item.word}
              </span>
            </div>
            <div className="nms-btns">
              <button
                type="button"
                className="is-main"
                onClick={() => {
                  setAccepted(true);
                  setPhase("done");
                }}
              >
                {lang === "zh" ? "算我对（手滑）" : "Count as right"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAccepted(false);
                  setPhase("done");
                }}
              >
                {lang === "zh" ? "确实不会" : "Missed it"}
              </button>
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className={"nms-done " + (accepted ? "is-ok" : "is-no")} role="status">
            <strong style={{ fontSize: "2cqw" }}>
              {accepted
                ? verdict.dist === 0
                  ? lang === "zh"
                    ? "✓ 完全正确"
                    : "✓ Exact match"
                  : lang === "zh"
                    ? "✓ 算你手滑过关"
                    : "✓ Accepted as typo"
                : verdict.reason === "short"
                  ? lang === "zh"
                    ? "✗ 短词（≤4 字母）不放水"
                    : "✗ Short word (<=4) never forgiven"
                  : verdict.reason === "first"
                    ? lang === "zh"
                      ? "✗ 首字母不一致，直接判定"
                      : "✗ First letter differs"
                    : lang === "zh"
                      ? "✗ 差距过大，按不会处理"
                      : "✗ Edit distance exceeded"}
            </strong>
            <span style={{ fontSize: "1.65cqw" }}>
              d={verdict.dist} · target: <b>{item.word}</b>
            </span>
          </div>
        )}
      </div>

      <div className="nms-foot">
        <span>
          {lang === "zh"
            ? "短词 ≤4 不放水 · 首字母不同硬拒"
            : "Short <=4 strict · 1st-char gate"}
        </span>
        <span>Levenshtein d={verdict.dist}</span>
      </div>
    </div>
  );
}
