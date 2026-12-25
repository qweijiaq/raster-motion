"use client";
import { useState } from "react";
import { CopySource } from "./Controls";

type DeckSlug = "photography" | "music" | "data" | "forms";

const DECK_CONTENT: Record<
  DeckSlug,
  {
    principles: [string, string][];
    prompt: string;
  }
> = {
  photography: {
    principles: [
      ["同位裁剪对齐", "两层对比照片共用同一裁切框，拖动分隔线时山脊与主体像素严丝合缝。"],
      ["缩略图 FLIP 展开", "打开全屏灯箱前记录缩略图位置，从最终边界反推位移与缩放，返回时焦点归还入口。"],
      ["显影时间轴编排", "先建立画幅轮廓，再逐步显影色彩与标题，最后按阅读顺序将底片归位。"],
    ],
    prompt: `请实现一个瑞士画廊级摄影暗房交互组件：
1. 缩略图与全屏灯箱共用照片 ID，支持 FLIP 动画展开并在按 Esc 退出时将焦点归还触发元素；
2. 对比模式使用 clip-path 共享同一画框，拖动指针时实时对齐两层画面；
3. 局部放大镜倍率 2.2×，边缘自动钳制防止露出空白；
4. 所有过渡遵循 ease-out 并尊重 prefers-reduced-motion。`,
  },
  music: {
    principles: [
      ["唱臂角度保留", "暂停唱片时保留当前旋转角度，唱针按已播时长平稳回落或抬升归位。"],
      ["悬停预读与按下定位", "波形条悬停只预读目标时间，按下拖动才真正改变播放进度，避免误触跳歌。"],
      ["换序不中断播放", "迷你与完整唱机共用唯一音频实例，队列重排后按 ID 追踪当前曲目无缝续播。"],
    ],
    prompt: `请实现一个实体唱机风格的音频播放交互组件：
1. 唱片与唱臂共用同一个 audio 实例，切换展开/迷你形态时不丢失播放时间与队列状态；
2. 暂停时保留唱片当前旋转角，避免复位闪跳；
3. 波形条区分 hover 预读游标与 pointerDown 拖拽定位；
4. 队列重排按稳定曲目 ID 追踪当前播放项，静音状态独立于音量值记忆。`,
  },
  data: {
    principles: [
      ["数值平滑插值", "筛选月份或切换指标时所有数字使用 tabular-nums 等宽平滑过渡，禁止宽度抖动。"],
      ["均值基准线参照", "在柱状/折线图中叠加清晰的参考均线，帮助读者零心算辨别高低异常。"],
      ["多维联动高亮", "悬浮或选中单一月份时同步高亮对应图表柱体、表格行与汇总指标。"],
    ],
    prompt: `请实现一个瑞士国际主义风格的数据叙事阅读报告组件：
1. 所有数值使用 font-variant-numeric: tabular-nums，并在切换筛选条件时平滑插值过渡；
2. 柱形/趋势图包含清晰的水平均值基准线，高亮当前聚焦的数据周期；
3. 图表与摘要卡片共享单一状态源，点击/悬停可多维联动定位；
4. 遵循清晰键值两列对齐与充足留白，避免高饱和渐变与装饰噪音。`,
  },
  forms: {
    principles: [
      ["渐进步骤收敛", "将选场次、人数与信息填写拆分为清晰的轻量步骤，减少首屏认知负担。"],
      ["错误就近轻提示", "校验失败时仅在对应字段下方给出克制说明，禁止整页跳动或阻塞式弹窗。"],
      ["仪式感撕票确认", "完成提交后以票根撕口/盖章等物理隐喻确认成功，让等待与结果更有温度。"],
    ],
    prompt: `请实现一个高完成度的展览预约表单与票据确认流程：
1. 按「选场次 → 选数量 → 确认信息 → 生成展览票」渐进式展开，每步状态清晰可见；
2. 按钮在提交中/成功/失败状态间保持固定 min-width 零抖动；
3. 数量步进器与场次选择带平滑过渡，完成后以带锯齿撕口动效的展览票作为成功凭证；
4. 全程支持键盘操作与 prefers-reduced-motion 降级。`,
  },
};

export function TopicStudioDeck({
  slug,
  slowMo,
  onToggleSlow,
  onOpenStudy,
}: {
  slug: DeckSlug;
  slowMo: boolean;
  onToggleSlow: () => void;
  onOpenStudy: () => void;
}) {
  const [openPrompt, setOpenPrompt] = useState(false);
  const data = DECK_CONTENT[slug];

  return (
    <section className="topic-deck" aria-label="设计文法与复刻配方">
      <div className="topic-deck-head">
        <div className="topic-deck-title">
          <small>STUDIO DECK</small>
          <strong>设计文法与复刻配方</strong>
        </div>
        <div className="topic-deck-actions">
          <button
            type="button"
            className="topic-deck-btn"
            aria-pressed={slowMo}
            onClick={onToggleSlow}
          >
            {slowMo ? "0.35× 慢动作中" : "1× 实时流速"}
          </button>
          <button type="button" className="topic-deck-btn" onClick={onOpenStudy}>
            查看交互拆解 ↗
          </button>
          <button
            type="button"
            className="topic-deck-btn is-primary"
            aria-expanded={openPrompt}
            onClick={() => setOpenPrompt((v) => !v)}
          >
            {openPrompt ? "收起 Prompt ↑" : "展开 AI 复刻 Prompt ↓"}
          </button>
        </div>
      </div>

      <div className="topic-deck-grid">
        {data.principles.map(([title, desc], i) => (
          <div key={title} className="topic-deck-item">
            <small>0{i + 1}</small>
            <b>{title}</b>
            <p>{desc}</p>
          </div>
        ))}
      </div>

      {openPrompt && (
        <div className="topic-deck-prompt">
          <div className="topic-deck-prompt-head">
            <span>可直接复制的 AI 实现 Prompt</span>
            <CopySource source={data.prompt} label="复制 Prompt" />
          </div>
          <pre tabIndex={0}>{data.prompt}</pre>
        </div>
      )}
    </section>
  );
}
