import type { MotionCase } from "./types";

export const mondaineRhythmCase: MotionCase = {
  id: "DATA-01",
  slug: "mondaine-rhythm",
  version: 1,
  driver: "time",
  category: "data",
  title: { en: "Station Clock", zh: "车站钟" },
  homeTriggerHint: { en: "Pause the second hand", zh: "点击暂停秒针" },
  taskPrompt: {
    en: "Adopt the iconic Swiss railway clock cadence: swift steady sweep followed by a crisp stop-to-go pause.",
    zh: "致敬瑞士联邦铁路钟：匀速走完行程，在刻度终点做短促机械停顿后再步进。",
  },
  summary: {
    en: "Turns waiting indicators or step cycles into calm, unmistakable mechanical rhythm using pure CSS keyframes.",
    zh: "用纯 CSS 关键帧把进度与等待变成克制、有辨识度的瑞士钟表节拍。",
  },
  scenes: [
    {
      id: "dial",
      label: { en: "Station clock dial", zh: "站台表盘刻度" },
      description: {
        en: "Classic red-paddle second hand sweeping 360° and pausing cleanly at 12.",
        zh: "经典红圆头秒针扫过一圈后在 12 点刻度短暂停顿。",
      },
    },
    {
      id: "rail",
      label: { en: "Step bar cadence", zh: "步进进度轨道" },
      description: {
        en: "Horizontal linear rail moving smoothly then pausing before cycling.",
        zh: "横向进度条匀速填满后做短暂停顿，再干脆归位。",
      },
    },
  ],
  params: [
    {
      key: "cycleDuration",
      label: { en: "Cycle duration", zh: "单圈周期" },
      description: {
        en: "Total length of one sweep plus its mechanical pause.",
        zh: "包含走动与终点停顿在内的完整单圈时长。",
      },
      unit: "ms",
      min: 1200,
      max: 3000,
      step: 100,
      defaultValue: 2000,
    },
    {
      key: "pausePercent",
      label: { en: "Hold pause", zh: "终点停顿占比" },
      description: {
        en: "Percentage of the cycle held crisp at the endpoint before snapping.",
        zh: "抵达终点刻度后保持静止所占周期的百分比。",
      },
      unit: "%",
      min: 8,
      max: 22,
      step: 2,
      defaultValue: 14,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Brand-defining loading states, ambient station/time widgets, and timed carousels.",
        "Moments where precision and calm pacing matter more than raw speed.",
      ],
      zh: [
        "具辨识度的加载态、时钟组件或定时切换节奏。",
        "强调精密感与从容节拍而非焦躁旋转菊花的场景。",
      ],
    },
    whenToAvoid: {
      en: [
        "Download or upload progress bars reporting real continuous bytes.",
        "Alert spinners requiring immediate urgent attention.",
      ],
      zh: [
        "需要真实反映连续字节百分比的文件下载/上传进度条。",
        "需要立刻提醒错误或紧急中断的警示状态。",
      ],
    },
    reducedMotion: {
      en: "Halts continuous rotation/sweeping and renders a crisp static indicator.",
      zh: "开启「减少动态效果」时停止循环扫动，显示静态刻度状态。",
    },
  },
  checks: {
    en: [
      "Verify the pause at the endpoint feels deliberate and crisp with zero bounce.",
      "Pause toggle halts animation cleanly without jumping.",
      "Reduced motion stops looping entirely.",
    ],
    zh: [
      "确认终点停顿干脆利落、无多余抖动或回弹。",
      "暂停开关能原地定格不跳帧。",
      "验证「减少动态效果」时完全停止循环动画。",
    ],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const cycle = params.cycleDuration ?? 2000;
    const pause = params.pausePercent ?? 14;
    const moveEnd = 100 - pause;
    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? "\n\n样式范围（完整瑞士风格，仅限此组件）：高对比黑白刻度盘配唯一瑞士信号红指针圆头。"
          : "";
      return `请实现瑞士联邦铁路钟式的「停顿节拍（Stop-to-Go）」周期动效。保留原有组件结构与色彩。

单周期总时长 ${cycle} ms：0% → ${moveEnd}% 使用 linear 匀速走完全程，${moveEnd}% → 100% 保持在终点刻度静止停顿（占比 ${pause}%），随后干脆进入下一周期。

优先使用纯 HTML + CSS @keyframes 实现，不要使用 JS setInterval / requestAnimationFrame 驱动帧循环。开启减少动态效果时停止循环并显示静态状态。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}`;
    }
    const styleBlockEn =
      scope === "swiss-style"
        ? "\n\nOptional Swiss style (this component only): high-contrast monochrome dial with a single signal-red paddle hand."
        : "";
    return `Implement a Swiss railway clock stop-to-go cadence. Keep existing structure and theme tokens intact.

Over a ${cycle} ms cycle: sweep linearly from 0% to ${moveEnd}%, then hold still at the endpoint from ${moveEnd}% to 100% (${pause}% pause) before resetting crisply for the next cycle.

Build purely with HTML + CSS @keyframes—do not drive frames with JS timers or requestAnimationFrame. Under prefers-reduced-motion: reduce, pause looping and show a static state. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}`;
  },
  buildCode: ({ params }) => {
    const cycle = params.cycleDuration ?? 2000;
    const pause = params.pausePercent ?? 14;
    const moveEnd = 100 - pause;
    return `/* Pure CSS — Mondaine Stop-to-Go (DATA-01) */
.mondaine-hand {
  transform-origin: 50% 80%;
  animation: rm-stop-to-go ${cycle}ms linear infinite;
}

@keyframes rm-stop-to-go {
  0%          { transform: rotate(0deg); }
  ${moveEnd}% { transform: rotate(360deg); }
  100%        { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .mondaine-hand { animation: none; transform: rotate(0deg); }
}`;
  },
};
