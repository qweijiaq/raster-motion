"use client";
import { useLayoutEffect, useState, useRef, useEffect } from "react";
import { Segments, type ExampleProps } from "./Controls";
import { pad } from "./Art";
import "./Photography.css";
import { Viewer, type Light } from "./markdown/Lightbox";
const roll = [
  "ridge",
  "lake",
  "glacier",
  "sea",
  "museum",
  "tower",
  "valley",
  "hills",
  "home",
].map((id, i) => ({
  id,
  src: "/plates/" + id + ".jpg",
  thumbnail: "/plates/" + id + ".jpg",
  name: [
    "群山之间",
    "湖岸",
    "冰川",
    "潮汐",
    "几何",
    "立面",
    "峡谷",
    "远丘",
    "归途",
  ][i],
}));
export default function Photography({ lesson = -1, onStudy }: ExampleProps) {
  const [frames, load] = useState(roll),
    [id, select] = useState(roll[lesson === 3 ? 1 : lesson === 4 ? 4 : 0].id),
    [layout, change] = useState(
      lesson === 8 || lesson === 5 || lesson === 6 ? 1 : 0,
    ),
    [kept, save] = useState<string[]>(
      lesson === 1 || lesson === 2 ? ["ridge", "glacier", "museum"] : [],
    ),
    [only, filter] = useState(lesson === 2),
    [tool, choose] = useState(lesson === 3 ? 1 : lesson === 4 ? 2 : 0),
    [split, setSplit] = useState(50),
    [direction, turn] = useState(1),
    [message, note] = useState("");
  const [pending, busy] = useState(0);
  const alive = useRef(true);
  const queued = useRef(Promise.resolve());
  const [point, pan] = useState([50, 50]);
  const [zoom, setZoom] = useState(2.2);
  const startX = useRef<number | null>(null);
  const [light, view] = useState<Light | null>(null);
  const input = useRef<HTMLInputElement>(null),
    urls = useRef<string[]>([]),
    film = useRef<HTMLDivElement>(null);
  const chosen = new Set(kept);
  const set = only ? frames.filter((f) => chosen.has(f.id)) : frames,
    index = Math.max(
      0,
      set.findIndex((f) => f.id === id),
    ),
    current = set[index];
  const likes = current && kept.includes(current.id);
  const opening = useRef<DOMRect | null>(null),
    print = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const rect = opening.current,
      node = print.current;
    if (!rect || !node) return;
    opening.current = null;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.scrollIntoView({ block: "nearest", behavior: "instant" });
    const dest = node.getBoundingClientRect();
    node.animate(
      [
        {
          transformOrigin: "0 0",
          transform:
            "translate(" +
            (rect.left - dest.left) +
            "px," +
            (rect.top - dest.top) +
            "px) scale(" +
            rect.width / dest.width +
            "," +
            rect.height / dest.height +
            ")",
        },
        { transformOrigin: "0 0", transform: "none" },
      ],
      { duration: 540, easing: "cubic-bezier(.18,.8,.22,1)" },
    );
  }, [layout]);
  function pick(n: number, user = true) {
    if (!set.length) return;
    if (user) onStudy?.(0);
    turn(n < index ? -1 : 1);
    select(set[(n + set.length) % set.length].id);
  }
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      urls.current.forEach((u) => URL.revokeObjectURL(u));
      urls.current = [];
    };
  }, []);
  useEffect(() => {
    const rail = film.current,
      b = rail?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (b && rail)
      rail.scrollLeft = b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2;
  }, [current, layout]);
  function keep(key: string) {
    onStudy?.(layout ? 5 : 1);
    save((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key],
    );
    if (only && current.id === key && set.length > 1)
      pick(index === set.length - 1 ? index - 1 : index + 1, false);
  }
  // Preserve input order and avoid launching a decoder for every original.
  async function add(files: File[]) {
    const valid: typeof roll = [];
    for (let i = 0; i < files.length && alive.current; i += 3) {
      const batch = await Promise.all(
        files.slice(i, i + 3).map(async (file) => {
          if (!file.type.startsWith("image/")) return null;
          const src = URL.createObjectURL(file);
          const img = new Image();
          img.src = src;
          try {
            await img.decode();
            if (!img.naturalWidth || !img.naturalHeight || !alive.current)
              throw new Error("Invalid image");
            let thumbnail = src;
            const scale = 512 / Math.max(img.naturalWidth, img.naturalHeight);
            if (scale < 1) {
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
              canvas.height = Math.max(
                1,
                Math.round(img.naturalHeight * scale),
              );
              const ctx = canvas.getContext("2d");
              if (ctx) {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const blob = await new Promise<Blob | null>((resolve) =>
                  canvas.toBlob(resolve, "image/webp", 0.82),
                );
                if (!alive.current) throw new Error("Closed");
                if (blob) {
                  thumbnail = URL.createObjectURL(blob);
                  urls.current.push(thumbnail);
                }
              }
            }
            urls.current.push(src);
            return { id: src, src, thumbnail, name: file.name };
          } catch {
            URL.revokeObjectURL(src);
            return null;
          } finally {
            img.removeAttribute("src");
          }
        }),
      );
      if (!alive.current) return;
      valid.push(...batch.filter((v) => v !== null));
      busy((n) => Math.max(0, n - batch.length));
    }
    if (!alive.current) return;
    note(
      valid.length !== files.length
        ? "已导入 " +
            valid.length +
            " 张，跳过 " +
            (files.length - valid.length) +
            " 个无法显示的文件"
        : "",
    );
    if (!valid.length) return;
    load((prev) => [...valid, ...prev]);
    filter(false);
    select(valid[0].id);
    change(0);
    choose(0);
  }
  function enqueue(files: File[]) {
    if (!files.length) return;
    onStudy?.(6);
    busy((n) => n + files.length);
    note("");
    queued.current = queued.current.then(() => add(files));
  }
  return (
    <section
      className="photo-lab"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        enqueue(Array.from(e.dataTransfer.files));
      }}
    >
      {light && (
        <Viewer
          light={light}
          set={(v) => {
            view(v);
            select(
              frames.find((f) => f.src === v.photos[v.index].src)?.id ?? id,
            );
          }}
          close={() => view(null)}
        />
      )}
      <div className="issue-row">
        <Segments
          label="照片布局"
          value={layout}
          set={(i) => {
            change(i);
            onStudy?.(i ? 5 : 0);
          }}
          options={["单张", "网格"]}
        />
        <div className="issue-row">
          {current && (
            <button
              onClick={(e) => {
                onStudy?.(2);
                view({
                  trigger: e.currentTarget,
                  photos: set.map((f) => ({ src: f.src, alt: f.name })),
                  index,
                });
              }}
            >
              放映 ↗
            </button>
          )}
          <button
            aria-pressed={only}
            onClick={() => {
              if (!only && kept.length && !likes)
                select(frames.find((f) => kept.includes(f.id))!.id);
              filter(!only);
              onStudy?.(1);
            }}
          >
            {only ? "全部照片" : "已选 " + kept.length}
          </button>
          <input
            hidden
            type="file"
            accept="image/*"
            multiple
            ref={input}
            onChange={(e) => {
              enqueue(Array.from(e.target.files || []));
              e.target.value = "";
            }}
          />
          <button onClick={() => input.current?.click()}>导入照片 ↑</button>
        </div>
      </div>
      {!!(pending || message) && (
        <p role="status">
          {pending ? "正在导入，还剩 " + pending + " 个文件" : message}
        </p>
      )}
      {!current ? (
        <div className="empty-frame">
          还没有选片。<button onClick={() => filter(false)}>浏览全部 →</button>
        </div>
      ) : layout ? (
        <div className="contact">
          {set.map((f, i) => (
            <div key={f.id}>
              <button
                onClick={(e) => {
                  opening.current = e.currentTarget.getBoundingClientRect();
                  pick(i, false);
                  change(0);
                  onStudy?.(8);
                }}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={f.thumbnail}
                  alt={f.name}
                />
              </button>
              <button
                aria-pressed={chosen.has(f.id)}
                onClick={() => keep(f.id)}
              >
                {kept.includes(f.id) ? "★" : "☆"}　{pad(i + 1)}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div
            ref={print}
            className={"print-view t" + tool}
            style={
              {
                "--focus": point[0] + "% " + point[1] + "%",
                "--zoom": String(zoom),
              } as React.CSSProperties
            }
            tabIndex={0}
            role={tool === 1 ? "slider" : "group"}
            aria-label={tool === 1 ? "原片比例" : "照片预览"}
            aria-valuenow={tool === 1 ? split : undefined}
            onKeyDown={(e) => {
              if (
                tool === 2 &&
                ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(
                  e.key,
                )
              ) {
                e.preventDefault();
                const axis = ["ArrowRight", "ArrowLeft"].includes(e.key)
                  ? 0
                  : 1;
                const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 5 : -5;
                pan(
                  point.map((v, i) =>
                    i === axis ? Math.min(100, Math.max(0, v + d)) : v,
                  ),
                );
                return;
              }
              if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
              e.preventDefault();
              const d = e.key === "ArrowRight" ? 1 : -1;
              if (tool === 1)
                setSplit(Math.max(0, Math.min(100, split + d * 5)));
              else pick(index + d);
            }}
            onPointerUp={(e) => {
              if (
                !tool &&
                startX.current !== null &&
                Math.abs(e.clientX - startX.current) > 52
              )
                pick(index + (e.clientX < startX.current ? 1 : -1));
              startX.current = null;
            }}
            onPointerDown={(e) => {
              if (!tool) {
                startX.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
              if (tool === 1) {
                e.currentTarget.setPointerCapture(e.pointerId);
                const r = e.currentTarget.getBoundingClientRect();
                setSplit(Math.round(((e.clientX - r.left) / r.width) * 100));
              }
            }}
            onPointerMove={(e) => {
              const el = e.currentTarget,
                r = el.getBoundingClientRect(),
                x = (100 * (e.clientX - r.left)) / r.width;
              if (tool === 1 && el.hasPointerCapture(e.pointerId))
                setSplit(Math.round(Math.max(0, Math.min(100, x))));
              if (tool === 2)
                pan(
                  [x, (100 * (e.clientY - r.top)) / r.height].map((v) =>
                    Math.min(100, Math.max(0, v)),
                  ),
                );
            }}
          >
            <div key={id} className={direction > 0 ? "east" : "west"}>
              <img draggable={false} alt={current.name} src={current.src} />
              {tool === 1 && (
                <>
                  <img
                    draggable={false}
                    alt=""
                    src={current.src}
                    style={{ clipPath: "inset(0 0 0 " + split + "%)" }}
                  />
                  <i style={{ left: split + "%" }}>↔</i>
                </>
              )}
            </div>
            {tool === 2 && (
              <aside className="navigator" aria-hidden>
                <img src={current.src} alt="" />
                <span
                  style={{
                    width: 100 / zoom + "%",
                    height: 100 / zoom + "%",
                    left: point[0] * (1 - 1 / zoom) + "%",
                    top: point[1] * (1 - 1 / zoom) + "%",
                  }}
                />
              </aside>
            )}
            {tool === 2 && (
              <div className="zoom-pills" role="group" aria-label="放大倍率">
                {[1.8, 2.2, 3].map((z) => (
                  <button
                    key={z}
                    type="button"
                    aria-pressed={zoom === z}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoom(z);
                    }}
                  >
                    {z.toFixed(1)}×
                  </button>
                ))}
              </div>
            )}
            {tool === 1 && (
              <>
                <span className="curtain-tag left" aria-hidden>原片</span>
                <span className="curtain-tag right" aria-hidden>黑白</span>
                <output className="exposure">
                  原片 {split}%　黑白 {100 - split}%
                </output>
              </>
            )}
            {!tool && (
              <>
                <h2 aria-label={current.name}>
                  {current.name.length > 19 ? (
                    <>
                      <span>{current.name.slice(0, -10)}</span>
                      <span>{current.name.slice(-10)}</span>
                    </>
                  ) : (
                    current.name
                  )}
                </h2>
                <small>
                  {pad(index + 1)} / {pad(set.length)}
                </small>
              </>
            )}
          </div>
          <div className="issue-row">
            <Segments
              label="查看方式"
              value={tool}
              set={(i) => {
                choose(i);
                onStudy?.([0, 3, 4][i]);
              }}
              options={["原片", "黑白对比", "放大"]}
            />
            <div className="issue-row">
              <button aria-pressed={likes} onClick={() => keep(current.id)}>
                {likes ? "★ 已选" : "☆ 选片"}
              </button>
              <button aria-label="上一张" onClick={() => pick(index - 1)}>
                ←
              </button>
              <button aria-label="下一张" onClick={() => pick(index + 1)}>
                →
              </button>
            </div>
          </div>
          <div className="film" ref={film}>
            {set.map((f, i) => (
              <button
                key={f.id}
                aria-pressed={f === current}
                onClick={() => pick(i)}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  alt={f.name}
                  src={f.thumbnail}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
