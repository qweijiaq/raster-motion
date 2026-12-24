import type { Lang } from "../preferences";

export type DeliveryScope = "motion-only" | "swiss-style";
export type DriverType = "time" | "scroll";
export const categories = {
  standard: { zh: "常用组件", en: "Essentials" },
  control: {
    zh: "基础控件",
    en: "Controls",
  },
  nav: {
    zh: "导航搜索",
    en: "Navigation",
  },
  grid: {
    zh: "列表布局",
    en: "Layout",
  },
  media: {
    zh: "图像媒体",
    en: "Media",
  },
  typography: {
    zh: "文字阅读",
    en: "Reading",
  },
  edit: {
    zh: "编辑写作",
    en: "Editing",
  },
  data: {
    zh: "数据图表",
    en: "Data",
  },
  feedback: {
    zh: "状态反馈",
    en: "Feedback",
  },
} as const;
export type MotionCategory = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as MotionCategory[];

export type LocalizedText = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface MotionParamSpec {
  key: string;
  label: LocalizedText;
  description: LocalizedText;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface MotionScene {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
}

export type MotionParams = Record<string, number>;

export interface MotionCase {
  id: string;
  slug: string;
  version: number;
  driver: DriverType;
  category: MotionCategory;
  title: LocalizedText;
  homeTriggerHint: LocalizedText;
  taskPrompt: LocalizedText;
  summary: LocalizedText;
  scenes: [MotionScene, ...MotionScene[]];
  params: MotionParamSpec[];
  behavior: {
    whenToUse: LocalizedList;
    whenToAvoid: LocalizedList;
    reducedMotion: LocalizedText;
  };
  checks: LocalizedList;
  buildPrompt: (args: {
    lang: Lang;
    scope: DeliveryScope;
    params: MotionParams;
    sceneId: string;
  }) => string;
  buildCode: (args: {
    source?: string;
    sceneId?: string;
    lang: Lang;
    scope: DeliveryScope;
    params: MotionParams;
  }) => string;
}
