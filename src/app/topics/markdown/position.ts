// A block and its reading offset survive reflow, unlike a document scrollTop.
export type Anchor = { line: number; offset: number; start: boolean };
export function blocks(root: HTMLElement) {
  return Array.from(root.children) as HTMLElement[];
}
function inset(source: boolean) {
  return source && innerWidth <= 800 ? Math.round(innerHeight * 0.36) + 68 : 90;
}
export function capturePosition(root: HTMLElement, source: boolean): Anchor {
  const y = inset(source);
  const el =
    blocks(root).find((el) => el.getBoundingClientRect().bottom > y + 6) ??
    (root.lastElementChild as HTMLElement);
  return {
    line: Number(el?.dataset.sourceLine || 0),
    offset: (el?.getBoundingClientRect().top ?? y) - y,
    start: window.scrollY < 5,
  };
}
export function blockAt(root: HTMLElement, line: number) {
  return blocks(root)
    .reverse()
    .find((el) => Number(el.dataset.sourceLine) <= line);
}
export function restorePosition(
  root: HTMLElement,
  anchor: Anchor,
  source: boolean,
) {
  if (anchor.start) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  const el = blockAt(root, anchor.line);
  if (!el) return;
  const r = el.getBoundingClientRect();
  window.scrollBy({
    top: r.top - inset(source) - Math.max(10 - r.height, anchor.offset),
    behavior: "instant",
  });
}
// Mirror the textarea's actual wrapping. Counting newlines loses the cursor on phones.
export function revealLine(field: HTMLTextAreaElement, line: number) {
  const text = field.value.split("\n").slice(0, line).join("\n");
  const mirror = document.createElement("div"),
    style = getComputedStyle(field);
  Object.assign(mirror.style, {
    position: "fixed",
    visibility: "hidden",
    pointerEvents: "none",
    inset: "0 auto auto 0",
    font: style.font,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    padding: style.padding,
    width: field.clientWidth + "px",
    boxSizing: "border-box",
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
  });
  mirror.textContent = text + (line ? "\n" : "");
  const marker = document.createElement("span");
  marker.textContent = "|";
  mirror.append(marker);
  document.body.append(mirror);
  field.scrollTop = Math.max(
    0,
    marker.offsetTop - parseFloat(style.paddingTop) - 4,
  );
  mirror.remove();
  const caret = line ? text.length + 1 : 0;
  field.setSelectionRange(caret, caret);
}
