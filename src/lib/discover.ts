import { MOTION_CASES, categories, type MotionCase } from "./motion-registry";
import { isPublished, keywords } from "./motion-registry/edition";
import data from "../app/lab/ideas.json";
// Keep previously shared index anchors stable when the gallery order changes.
const extraIds: Record<string, string> = {
  breadcrumb: "198",
  "confirm-dialog": "199",
  "side-drawer": "200",
  "simple-select": "201",
  "radio-group": "202",
  "check-group": "203",
  "binary-switch": "204",
  "faq-panel": "205",
  "page-nav": "206",
  "standard-tabs": "207",
  "help-tip": "208",
  "undo-toast": "209",

  "photo-curtain": "172",
  "margin-flow": "173",
  "path-reverse": "174",
  "bridge-line": "175",
  "frame-step": "176",
  "evidence-sides": "177",
  "chapter-days": "178",
  "ink-sample": "179",
  "canvas-sort": "180",
  "photo-lens": "181",
  "pair-glyph": "182",
  "mini-listen": "183",
  "region-zoom": "184",
  "shelf-year": "185",
  "wrap-word": "186",
  "topic-shift": "187",
  "brief-sort": "188",
  "recall-gaps": "189",
  "review-return": "190",
  "suggest-join": "191",
  "loop-gallery": "192",
  "port-match": "193",
  "path-history": "194",
  "asset-landing": "195",
  "clone-graph": "196",
  "priority-exit": "197",
  "inline-inspector": "171",
  "vinyl-sleeve": "159",
  "swiss-red-rail": "160",
  "photo-fan": "161",
  "baseline-reveal": "162",
  "mondaine-rhythm": "163",
  "asymmetric-split-wipe": "164",
  "tabular-counter": "165",
  "modular-expansion": "166",
  "sticky-masthead": "167",
  "crosshair-grid": "168",
  "list-to-detail": "169",
  "typographic-inversion": "170",
};
export const entries = MOTION_CASES.map((motion) => {
  const item = data.find((row) => "F" + row.id === motion.id);
  return {
    id: item?.id ?? extraIds[motion.slug] ?? motion.id,
    slug: item?.slug ?? motion.slug,
    route: motion.slug,
    motion,
    kind: motion.category,
    legacy: item?.title ?? motion.title.zh,
    title: motion.title.zh,
    archived: !isPublished(motion.slug),
    idea: motion.homeTriggerHint.zh,
    state: item?.state === "已演示" ? "已演示" : "普通",
  };
});
export const sorted = entries
  .slice()
  .sort(
    (a, b) =>
      Number(b.state === "已演示") - Number(a.state === "已演示") ||
      a.id.localeCompare(b.id),
  );
export const identity = (d: (typeof entries)[number]) =>
  d.slug + "/" + d.legacy;

const terms: Record<string, string> = {
  "simple-select":
    "select dropdown combobox 选择器 下拉选择 下拉菜单 下拉框 表单 下拉选择框",
  "option-search":
    "searchable-dropdown searchable-combobox autocomplete 可搜索选择框 搜索选择器",
  "confirm-dialog": "dialog modal alert 弹窗 对话框 模态框 确认框 提示框",
  "side-drawer": "drawer sheet 侧边栏 抽屉",
  "undo-toast": "toast snackbar 消息 提示框 通知",
  "help-tip": "tooltip 提示框 悬浮提示",
  "standard-tabs": "tab tabs 标签页 选项卡",
  "clear-field": "input textbox 输入框 清空 表单",
  "eye-shutter": "input password 输入框 密码 表单",
  "article-skeleton": "skeleton loading 加载",
  "radio-group": "radio 单选 表单",
  "check-group": "checkbox 复选 表单",
  "binary-switch": "switch toggle 开关",
  "calendar-shift": "date picker datepicker 日历 日期 表单",
  "search-glide": "search input 搜索框 输入框",
  "canvas-sort": "drag 拖动 拖拽 整理",
  "topic-shift": "drag reorder 列表 重排 排序 拖拽排序 拖动排序 章节移动",
  "priority-exit": "筛选列表 列表补位 补位 退出",
  "undo-stack": "撤销删除 列表补位 undo",
  "photo-fan": "摄影 照片 相册",
  "photo-curtain": "对比 摄影",
  "book-hinge": "翻页 书本",
  "asset-landing": "drop 拖拽 上传 上传图片",
  "resizable-rail": "拖拽 拖动 分栏",
  "page-nav": "pagination 分页",
  "chapter-days": "拖拽排序 拖动排序 列表 重排 章节 排序",
  "code-fold": "markdown md 代码块 代码折叠",
  "note-return": "markdown md 脚注 锚点",
  "wrap-word": "markdown md 行内标记 强调",
  "reference-copy": "markdown md 引用",
  "margin-link": "markdown 批注",
  "faq-panel": "accordion 折叠",
  "loop-gallery": "carousel 轮播",
};
const norm = (s: string) => s.toLowerCase().normalize("NFKC").trim();
const index = new Map(
  entries.map((e) => {
    const c = e.motion;
    const exact = [
      c.slug,
      c.slug.replaceAll("-", " "),
      ...Object.values(c.title),
      ...(terms[c.slug] || "").split(" "),
      keywords(c.slug),
      e.legacy,
    ]
      .filter(Boolean)
      .map(norm);
    const text = norm(
      [
        ...exact,
        ...Object.values(c.summary),
        ...Object.values(c.homeTriggerHint),
        ...Object.values(categories[c.category]),
        ...c.scenes.flatMap((s) => Object.values(s.label)),
      ].join(" "),
    );
    return [c.slug, { id: e.id, exact, text, code: norm(c.id) }];
  }),
);
export function rank<T>(
  items: T[],
  query: string,
  resolve: (item: T) => MotionCase,
) {
  const q = norm(query);
  if (!q) return items;
  const tokens = q.split(/\s+/);
  return items
    .map((item) => {
      const m = index.get(resolve(item).slug)!;
      const no = q.match(/^#?f?(\d{1,3})$/)?.[1];
      const score = no
        ? m.id === no.padStart(3, "0")
          ? 100
          : 0
        : resolve(item).slug === "simple-select" &&
            ["dropdown", "combobox", "select", "下拉", "下拉框"].includes(q)
          ? 95
          : m.exact.includes(q) || m.code === q
            ? 90
            : m.exact.some((t) => t.startsWith(q))
              ? 60
              : m.exact.some((t) => t.includes(q))
                ? 40
                : tokens.every((t) => m.text.includes(t))
                  ? 10
                  : 0;
      return { item, score };
    })
    .filter((x) => x.score)
    .sort(
      (a, b) =>
        b.score - a.score ||
        index
          .get(resolve(a.item).slug)!
          .id.localeCompare(index.get(resolve(b.item).slug)!.id),
    )
    .map((x) => x.item);
}
