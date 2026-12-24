import type { Lang } from "./preferences";

export const uiCopy: Record<
  Lang,
  {
    brand: string;
    tagline: string;
    viewDetails: string;
    backToArchive: string;
    prevCase: string;
    nextCase: string;
    themePaper: string;
    themeDark: string;
    langLabel: string;
    themeLabel: string;
    footerAbout: string;
    footerLicense: string;
    footerNote: string;
    startScrollDemo: string;
    exitScrollDemo: string;
    scrollHintActive: string;
    replay: string;
    slowMo: string;
    slowMoActive: string;
    resetScroll: string;
    gridGuide: string;
    compareAB: string;
    exitCompare: string;
    sceneLabel: string;
    paramsTitle: string;
    resetDefaults: string;
    saveAsA: string;
    copyLink: string;
    linkCopied: string;
    compareVersionA: string;
    compareVersionB: string;
    changedParams: string;
    noDiff: string;
    singleChangeTip: string;
    deliveryTitle: string;
    scopeLabel: string;
    scopeMotionOnly: string;
    scopeSwissStyle: string;
    scopeMotionHint: string;
    scopeSwissHint: string;
    modePrompt: string;
    modeCode: string;
    copyPrompt: string;
    copyCode: string;
    copied: string;
    copyFailed: string;
    expandFull: string;
    collapseFull: string;
    designNotesTitle: string;
    whenToUse: string;
    whenToAvoid: string;
    paramEffects: string;
    reducedMotionNote: string;
    checkSteps: string;
    reducedMotionBanner: string;
    fallbackNotice: string;
    unknownVersionNotice: string;
  }
> = {
  en: {
    brand: "Raster Motion",
    tagline: "Try a motion pattern, tune it, then copy the code or prompt.",
    viewDetails: "View details",
    backToArchive: "Archive",
    prevCase: "Previous",
    nextCase: "Next",
    themePaper: "Paper",
    themeDark: "Dark",
    langLabel: "Language",
    themeLabel: "Theme",
    footerAbout:
      "Swiss International Style motion archive built for real projects, bilingual typography, and reproducible AI prompts.",
    footerLicense: "MIT License",
    footerNote: "No account required. Preview, tune, and copy directly.",
    startScrollDemo: "Start trying",
    exitScrollDemo: "Exit demo",
    scrollHintActive: "Scroll inside this frame to collapse the masthead.",
    replay: "Replay",
    slowMo: "0.25x Slow",
    slowMoActive: "0.25x On",
    resetScroll: "Back to top",
    gridGuide: "Grid guides",
    compareAB: "Compare A/B",
    exitCompare: "Exit compare",
    sceneLabel: "Scene",
    paramsTitle: "Parameters",
    resetDefaults: "Reset defaults",
    saveAsA: "Save as A",
    copyLink: "Copy settings link",
    linkCopied: "Link copied",
    compareVersionA: "A · Baseline",
    compareVersionB: "B · Current",
    changedParams: "Changed parameters",
    noDiff: "A and B currently match. Adjust a parameter to compare.",
    singleChangeTip: "Tip: change one parameter at a time to judge its effect clearly.",
    deliveryTitle: "Take it with you",
    scopeLabel: "Scope",
    scopeMotionOnly: "Motion only",
    scopeSwissStyle: "Full Swiss style",
    scopeMotionHint: "Keeps your existing fonts, colors, layout, and routes.",
    scopeSwissHint: "Adds Swiss typography, spacing, and contrast rules to this component only.",
    modePrompt: "Prompt",
    modeCode: "Reference code",
    copyPrompt: "Copy prompt",
    copyCode: "Copy code",
    copied: "Copied",
    copyFailed: "Clipboard unavailable. Select and copy the text below.",
    expandFull: "Inspect full text",
    collapseFull: "Hide full text",
    designNotesTitle: "Design notes & verification",
    whenToUse: "When to use",
    whenToAvoid: "When to avoid",
    paramEffects: "How parameters affect reading & interaction",
    reducedMotionNote: "Reduced motion behavior",
    checkSteps: "Repro checklist",
    reducedMotionBanner: "System reduced motion is enabled. Demos show static end states.",
    fallbackNotice: "Some URL parameters were out of range and reset to safe bounds:",
    unknownVersionNotice: "This link references an unrecognized parameter version. Default values are shown.",
  },
  zh: {
    brand: "Raster Motion",
    tagline: "试一试动效，调好节奏，复制代码或提示词。",
    viewDetails: "查看详情",
    backToArchive: "返回目录",
    prevCase: "上一个",
    nextCase: "下一个",
    themePaper: "纸白",
    themeDark: "深色",
    langLabel: "语言",
    themeLabel: "主题",
    footerAbout:
      "面向真实项目、双语排版与可复现 AI 提示词的瑞士国际主义动效档案馆。",
    footerLicense: "MIT 许可",
    footerNote: "无需登录，直接浏览、调参与复制。",
    startScrollDemo: "开始体验",
    exitScrollDemo: "退出体验",
    scrollHintActive: "在此画布内上下滚动，观察刊头收起与恢复。",
    replay: "重放",
    slowMo: "0.25x 慢放",
    slowMoActive: "0.25x 已开",
    resetScroll: "回到起点",
    gridGuide: "辅助网格",
    compareAB: "A/B 对比",
    exitCompare: "退出对比",
    sceneLabel: "场景",
    paramsTitle: "参数调节",
    resetDefaults: "恢复默认",
    saveAsA: "存为 A",
    copyLink: "复制设置链接",
    linkCopied: "已复制链接",
    compareVersionA: "A · 基准设置",
    compareVersionB: "B · 当前设置",
    changedParams: "变动参数",
    noDiff: "当前 A 与 B 一致，调整任一参数即可对比。",
    singleChangeTip: "建议一次只改一项，更容易判断该参数的实际作用。",
    deliveryTitle: "带走实现",
    scopeLabel: "应用范围",
    scopeMotionOnly: "仅应用动效",
    scopeSwissStyle: "完整瑞士风格",
    scopeMotionHint: "保留你项目现有的字体、配色、布局与路由。",
    scopeSwissHint: "仅在目标组件内附加瑞士排版、间距与对比度规范。",
    modePrompt: "提示词",
    modeCode: "参考代码",
    copyPrompt: "复制提示词",
    copyCode: "复制代码",
    copied: "已复制",
    copyFailed: "无法自动复制，请直接选中下方全文复制。",
    expandFull: "展开查看完整内容",
    collapseFull: "收起完整内容",
    designNotesTitle: "设计说明与复现检查",
    whenToUse: "适用场景",
    whenToAvoid: "何时慎用",
    paramEffects: "参数如何影响阅读与操作",
    reducedMotionNote: "减少动态效果时的行为",
    checkSteps: "复现检查步骤",
    reducedMotionBanner: "检测到系统开启了「减少动态效果」，示例已自动呈现静态终态。",
    fallbackNotice: "部分链接参数超出允许范围，已自动回退到安全值：",
    unknownVersionNotice: "链接中的参数版本无法识别，已加载当前默认设置。",
  },
};
