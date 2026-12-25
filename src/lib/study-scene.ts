import type { MotionCase } from "./motion-registry";
import type { Theme } from "./preferences";

// Only switch palettes. "Delete" and "alert" are different examples, not themes.
const darkPalettes = new Set([
  "dark",
  "night",
  "monolith",
  "graphite",
  "obsidian",
  "slate",
]);
export function studyScene(item: MotionCase, theme: Theme) {
  const isDark = (id: string) =>
    darkPalettes.has(id) || (item.slug === "rotary-knob" && id === "studio");
  return (
    item.scenes.find((scene) => isDark(scene.id) === (theme === "dark")) ??
    item.scenes[0]
  ).id;
}
