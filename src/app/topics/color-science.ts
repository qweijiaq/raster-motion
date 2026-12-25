export type SwissInk = {
  id: string;
  name: string;
  en: string;
  hex: string;
};

export const SWISS_INKS: readonly SwissInk[] = [
  { id: "zurich-red", name: "苏黎世朱红", en: "Zurich Red", hex: "#E0311F" },
  { id: "basel-blue", name: "巴塞尔钴蓝", en: "Basel Cobalt", hex: "#1D4ED8" },
  { id: "geneva-green", name: "日内瓦森绿", en: "Geneva Green", hex: "#15803D" },
  { id: "bern-ochre", name: "伯尔尼赭黄", en: "Bern Ochre", hex: "#B45309" },
  { id: "darkroom-ink", name: "暗房碳黑", en: "Darkroom Ink", hex: "#18181B" },
] as const;

export type CvdMode =
  | "normal"
  | "protanopia"
  | "deuteranopia"
  | "tritanopia"
  | "achromatopsia";

export const CVD_MODES: readonly { id: CvdMode; name: string }[] = [
  { id: "normal", name: "正常视觉" },
  { id: "protanopia", name: "红色盲" },
  { id: "deuteranopia", name: "绿色盲" },
  { id: "tritanopia", name: "蓝黄色盲" },
  { id: "achromatopsia", name: "单色灰度" },
] as const;

export function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace("#", "").trim();
  const full = c.length === 3 ? c.split("").map((x) => x + x).join("") : c;
  return [
    parseInt(full.slice(0, 2), 16) || 0,
    parseInt(full.slice(2, 4), 16) || 0,
    parseInt(full.slice(4, 6), 16) || 0,
  ];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(v: number): number {
  const c = Math.max(0, Math.min(1, v));
  return c <= 0.0031308 ? c * 12.92 * 255 : (1.055 * Math.pow(c, 1 / 2.4) - 0.055) * 255;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

export function wcagContrast(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/**
 * APCA W3 perceptual lightness contrast (Lc, roughly -108 to +106).
 */
export function apcaContrast(fg: string, bg: string): number {
  const toY = (hex: string) => {
    const [r, g, b] = hexToRgb(hex);
    return (
      0.2126729 * Math.pow(r / 255, 2.4) +
      0.7151522 * Math.pow(g / 255, 2.4) +
      0.072175 * Math.pow(b / 255, 2.4)
    );
  };
  let yTxt = toY(fg);
  let yBg = toY(bg);
  const blkThrs = 0.022;
  const blkClmp = 1.414;
  if (yTxt < blkThrs) yTxt += Math.pow(blkThrs - yTxt, blkClmp);
  if (yBg < blkThrs) yBg += Math.pow(blkThrs - yBg, blkClmp);
  if (Math.abs(yBg - yTxt) < 0.0005) return 0;

  let output = 0;
  if (yBg > yTxt) {
    const sapc = (Math.pow(yBg, 0.56) - Math.pow(yTxt, 0.57)) * 1.14;
    output = sapc < 0.1 ? 0 : sapc - 0.027;
  } else {
    const sapc = (Math.pow(yBg, 0.65) - Math.pow(yTxt, 0.62)) * 1.14;
    output = sapc > -0.1 ? 0 : sapc + 0.027;
  }
  return Math.round(output * 1000) / 10;
}

export function kelvinToPaperHex(kelvin: number): string {
  const t = Math.max(0, Math.min(1, (kelvin - 2700) / (7500 - 2700)));
  const r = 252 - t * 14;
  const g = 246 - t * 4;
  const b = 230 + t * 20;
  return rgbToHex(r, g, b);
}

export function generateTonalRamp(hex: string): { stop: number; hex: string }[] {
  const [r, g, b] = hexToRgb(hex);
  const mix = (target: [number, number, number], amt: number) =>
    rgbToHex(r + (target[0] - r) * amt, g + (target[1] - g) * amt, b + (target[2] - b) * amt);
  return [
    { stop: 50, hex: mix([255, 255, 255], 0.91) },
    { stop: 100, hex: mix([255, 255, 255], 0.78) },
    { stop: 300, hex: mix([255, 255, 255], 0.44) },
    { stop: 500, hex: hex.toUpperCase() },
    { stop: 700, hex: mix([12, 12, 14], 0.28) },
    { stop: 850, hex: mix([12, 12, 14], 0.56) },
    { stop: 950, hex: mix([12, 12, 14], 0.78) },
  ];
}

const CVD_MATRICES: Record<Exclude<CvdMode, "normal">, number[]> = {
  protanopia: [0.56667, 0.43333, 0, 0.55833, 0.44167, 0, 0, 0.24167, 0.75833],
  deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
  tritanopia: [0.95, 0.05, 0, 0, 0.43333, 0.56667, 0, 0.475, 0.525],
  achromatopsia: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
};

export function simulateCvd(hex: string, mode: CvdMode): string {
  if (mode === "normal") return hex.toUpperCase();
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
  const m = CVD_MATRICES[mode];
  const nr = m[0] * r + m[1] * g + m[2] * b;
  const ng = m[3] * r + m[4] * g + m[5] * b;
  const nb = m[6] * r + m[7] * g + m[8] * b;
  return rgbToHex(linearToSrgb(nr), linearToSrgb(ng), linearToSrgb(nb));
}
