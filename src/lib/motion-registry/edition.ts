import edition from "./edition.json";
const { groups, aliases } = edition;
export const sections = {
  components: { zh: "通用组件", en: "Components" },
  patterns: { zh: "交互模式", en: "Patterns" },
  experiments: { zh: "实验交互", en: "Experiments" },
};
export type Section = keyof typeof sections;
export const sectionKeys = Object.keys(sections) as Section[];
export const inSection = (slug: string, key: Section) =>
  groups[key].includes(slug);
export const isPublished = (slug: string) =>
  sectionKeys.some((k) => inSection(slug, k));
export const keywords = (slug: string) =>
  (aliases as Record<string, string>)[slug] ?? "";

// Alternate hands-on examples with smaller controls at every scroll depth.
const opening = [
  "vinyl-sleeve",
  "undo-stack",
  "priority-exit",
  "simple-select",
  "photo-fan",
  "swiss-red-rail",
  "photo-lens",
  "book-hinge",
  "wave-scrub",
  "inline-inspector",
  "calendar-shift",
  "photo-curtain",
  "check-group",
  "binary-switch",
  "standard-tabs",
];
const queues = sectionKeys.map((k) =>
  groups[k].filter((s) => !opening.includes(s)),
);
export const editionOrder = [...opening];
while (queues.some((q) => q.length)) {
  for (const i of [1, 0, 2, 0, 1, 1]) {
    const slug = queues[i].shift();
    if (slug) editionOrder.push(slug);
  }
}
