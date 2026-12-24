export type GridPreset = {
  id: string;
  name: string;
  cols: number;
  template: string;
};

export const GRID_PRESETS: readonly GridPreset[] = [
  { id: "12col", name: "12 列经典瑞士", cols: 12, template: "repeat(12, minmax(0, 1fr))" },
  { id: "golden", name: "黄金双栏 1:1.618", cols: 2, template: "1fr 1.618fr" },
  { id: "6col", name: "6×4 模块网格", cols: 6, template: "repeat(6, minmax(0, 1fr))" },
  { id: "8pt", name: "8pt 界面栅格", cols: 8, template: "repeat(8, minmax(0, 1fr))" },
] as const;

export type TypeScale = {
  ratio: number;
  name: string;
  short: string;
};

export const TYPE_SCALES: readonly TypeScale[] = [
  { ratio: 1.2, name: "小三度", short: "1.20" },
  { ratio: 1.25, name: "大三度", short: "1.25" },
  { ratio: 1.333, name: "完全四度", short: "1.333" },
  { ratio: 1.414, name: "ISO √2", short: "1.414" },
  { ratio: 1.618, name: "黄金比", short: "1.618" },
] as const;

export function snapToBaseline(px: number, unit = 8): number {
  return Math.max(unit, Math.round(px / unit) * unit);
}

export type ScaleStep = {
  key: string;
  label: string;
  power: number;
  size: number;
  lineHeight: number;
};

export function computeScaleLadder(basePx: number, ratio: number): ScaleStep[] {
  const specs = [
    { key: "caption", label: "辅助", power: -1 },
    { key: "body", label: "正文", power: 0 },
    { key: "h3", label: "小节", power: 1 },
    { key: "h2", label: "标题", power: 2 },
    { key: "h1", label: "主标", power: 3 },
    { key: "display", label: "展板", power: 4 },
  ];
  return specs.map((s) => {
    const raw = basePx * Math.pow(ratio, s.power);
    const size = Math.max(11, Math.round(raw * 10) / 10);
    const targetLead = s.power <= 0 ? size * 1.6 : s.power <= 2 ? size * 1.3 : size * 1.12;
    const lineHeight = snapToBaseline(targetLead, 4);
    return { ...s, size, lineHeight };
  });
}

export function computeColumnMetrics(
  containerW: number,
  cols: number,
  gutter: number,
  margin: number,
) {
  const contentW = Math.max(0, containerW - margin * 2);
  const totalGutter = Math.max(0, cols - 1) * gutter;
  const colW = cols > 0 ? Math.max(0, (contentW - totalGutter) / cols) : 0;
  return {
    contentW: Math.round(contentW),
    colW: Math.round(colW * 10) / 10,
    span: (n: number) => Math.round((colW * n + gutter * Math.max(0, n - 1)) * 10) / 10,
  };
}

export function evaluateMeasure(charsPerLine: number): {
  status: "narrow" | "ideal" | "wide";
  label: string;
} {
  if (charsPerLine < 45) return { status: "narrow", label: "过窄 · 频繁换行" };
  if (charsPerLine <= 75) return { status: "ideal", label: "舒适阅读区间" };
  return { status: "wide", label: "过宽 · 视线易丢行" };
}
