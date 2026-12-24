import edition from "./edition.json";
const { aliases } = edition;
export const sections = {
  components: { zh: "通用组件", en: "Components" },
  patterns: { zh: "交互模式", en: "Patterns" },
  experiments: { zh: "实验交互", en: "Experiments" },
};
export type Section = keyof typeof sections;
export const sectionKeys = Object.keys(sections) as Section[];
// The order is editorial. Search, favorites and /collection keep the full registry.
const selection = new Map(Object.entries(edition.selection));
export const editionOrder = [...selection.keys()];
export const inSection = (slug: string, key: Section) =>
  selection.get(slug) === key;
export const isPublished = (slug: string) => selection.has(slug);
export const keywords = (slug: string) =>
  (aliases as Record<string, string>)[slug] ?? "";
