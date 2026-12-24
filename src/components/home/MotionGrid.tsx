import { Component, createRef, type ReactNode } from "react";
import { placement, timing } from "@/lib/motion-timing";

type Props = {
  children: ReactNode;
  className: string;
  layout: string;
  reduced: boolean;
  searching: boolean;
};
type Snapshot = Map<string, { rect: DOMRect; opacity: string }> | null;
export class MotionGrid extends Component<Props, {}, Snapshot> {
  private grid = createRef<HTMLElement>();
  private moves = new Set<Animation>();
  private clear() {
    for (const move of this.moves) move.cancel();
    this.moves.clear();
  }
  componentWillUnmount() {
    this.clear();
  }
  getSnapshotBeforeUpdate(prev: Props): Snapshot {
    if (
      prev.layout === this.props.layout &&
      prev.reduced === this.props.reduced
    )
      return null;
    const visible: Snapshot = new Map();
    if (!this.props.reduced)
      for (const item of Array.from(this.grid.current!.children)) {
        const rect = item.getBoundingClientRect();
        if (rect.width && rect.bottom > 0 && rect.top < innerHeight)
          visible.set(item.id, {
            rect,
            opacity: getComputedStyle(item).opacity,
          });
      }
    return visible;
  }
  componentDidUpdate(_prev: Props, _state: {}, snapshot?: Snapshot) {
    if (!snapshot) return;
    this.clear();
    if (this.props.reduced) return;
    const items = Array.from(this.grid.current!.children).map((item) => ({
      item,
      rect: item.getBoundingClientRect(),
    }));
    for (const { item, rect } of items) {
      if (
        !rect.width ||
        !rect.height ||
        rect.bottom <= 0 ||
        rect.top >= innerHeight
      )
        continue;
      const old = snapshot.get(item.id);
      if (!old && this.props.searching) continue;
      if (
        old &&
        old.rect.x === rect.x &&
        old.rect.y === rect.y &&
        old.rect.width === rect.width &&
        old.rect.height === rect.height &&
        old.opacity === "1"
      )
        continue;
      const move = item.animate(
        [
          {
            transform: old ? placement(old.rect, rect) : "translateY(8px)",
            opacity: old?.opacity ?? 0,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: old ? timing.layout : 190, easing: timing.settle },
      );
      this.moves.add(move);
      move.onfinish = () => this.moves.delete(move);
    }
  }
  render() {
    return (
      <section className={this.props.className} ref={this.grid}>
        {this.props.children}
      </section>
    );
  }
}
