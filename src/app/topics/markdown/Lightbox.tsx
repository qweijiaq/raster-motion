"use client";
import { useRef, useLayoutEffect, useState } from "react";
type Photo = { src: string; alt: string };
export type Light = { photos: Photo[]; index: number; trigger: HTMLElement };
const motion = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
function Caption({ text }: { text: string }) {
  const [full, show] = useState(false);
  const filename = /[.](?:jpe?g|png|heic|tiff?|gif|webp|avif|bmp|svg)$/i.test(
    text,
  );
  if (filename && text.length > 23)
    return (
      <>
        <button
          aria-label={text}
          aria-expanded={full}
          className="viewer-filename"
          onClick={() => show(!full)}
        >
          <span>{text.slice(0, -12)}</span>
          <span>{text.slice(-12)}</span>
        </button>
        {full && <span tabIndex={0}>{text}</span>}
      </>
    );
  return <span tabIndex={text.length > 24 ? 0 : undefined}>{text}</span>;
}
export function Viewer({
  light,
  set,
  close,
}: {
  light: Light;
  set: (v: Light) => void;
  close: () => void;
}) {
  const { photos, index, trigger } = light,
    photo = photos[index];
  const root = useRef<HTMLDivElement>(null),
    picture = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; y: number; time: number } | null>(null),
    direction = useRef(0),
    closing = useRef(false);
  const target = () =>
    Array.from(
      trigger.closest("figure")?.querySelectorAll<HTMLElement>(".md-photo") ||
        [],
    )[index] || trigger;
  function origin() {
    const from = target().getBoundingClientRect(),
      to = picture.current!.getBoundingClientRect();
    const scale = Math.max(from.width / to.width, from.height / to.height);
    if (
      !Number.isFinite(scale) ||
      !scale ||
      from.bottom < 0 ||
      from.top > innerHeight
    )
      return { opacity: 0, transform: "scale(.97)" };
    const x = from.left + from.width / 2 - to.left - to.width / 2,
      y = from.top + from.height / 2 - to.top - to.height / 2;
    return {
      transform: "translate(" + x + "px," + y + "px) scale(" + scale + ")",
      clipPath:
        "inset(" +
        (50 - (from.height / to.height / scale) * 50) +
        "% " +
        (50 - (from.width / to.width / scale) * 50) +
        "%)",
    };
  }
  const full = {
    transform: "translate(0px,0px) scale(1)",
    clipPath: "inset(0% 0%)",
    opacity: 1,
  };
  function enter() {
    if (!motion() || closing.current) return;
    const side = direction.current;
    picture.current?.animate(
      [
        side
          ? { opacity: 0.15, transform: "translateX(" + side * 52 + "px)" }
          : origin(),
        full,
      ],
      { duration: side ? 290 : 440, easing: "cubic-bezier(.19,.75,.17,1)" },
    );
  }
  function move(step: number) {
    if (closing.current || photos.length <= 1) return;
    direction.current = step;
    set({ ...light, index: (index + photos.length + step) % photos.length });
  }
  function exit() {
    if (closing.current) return;
    closing.current = true;
    if (!motion() || !picture.current?.naturalWidth) {
      close();
      return;
    }
    const img = picture.current;
    for (const a of img.getAnimations()) a.cancel();
    img.style.transform = "";
    const dest = origin();
    root.current?.animate(
      [{ backgroundColor: "#101010fa" }, { backgroundColor: "transparent" }],
      { duration: 250, fill: "forwards" },
    );
    const anim = img.animate([full, dest], {
      duration: 265,
      easing: "cubic-bezier(.35,0,.2,1)",
      fill: "forwards",
    });
    anim.onfinish = close;
    anim.oncancel = close;
  }
  useLayoutEffect(() => {
    const box = root.current!,
      locked: HTMLElement[] = [];
    for (
      let el: HTMLElement | null = box;
      el && el !== document.body;
      el = el.parentElement
    ) {
      for (const sibling of Array.from(el.parentElement?.children || [])) {
        if (
          sibling !== el &&
          sibling instanceof HTMLElement &&
          !sibling.inert &&
          !["SCRIPT", "STYLE", "LINK"].includes(sibling.tagName)
        ) {
          sibling.inert = true;
          locked.push(sibling);
        }
      }
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      locked.forEach((el) => (el.inert = false));
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);
  return (
    <div
      ref={root}
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label="图片预览"
      onClick={(e) => {
        if (e.target === e.currentTarget) exit();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          exit();
        }
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "Tab") {
          e.preventDefault();
          const list = Array.from(
            root.current!.querySelectorAll<HTMLElement>(
              "button, [tabindex='0']",
            ),
          );
          list[
            (list.indexOf(document.activeElement as HTMLButtonElement) +
              (e.shiftKey ? -1 : 1) +
              list.length) %
              list.length
          ].focus();
        }
      }}
    >
      <style>{`
        .viewer{grid-template-columns:minmax(0,1fr);padding:0 4vw;gap:clamp(6px,1.7dvh,16px)}
        .viewer>button{z-index:2;min-width:40px;min-height:40px;text-align:center;top:1dvh}
        .viewer>img{max-height:min(74dvh,calc(83dvh - 110px));object-fit:contain;align-self:center}
        .viewer>div{min-width:0;width:min(100%,680px);justify-content:center;gap:clamp(6px,2vw,24px)}
        .viewer>div button{min-width:42px;min-height:42px;text-align:center;flex:none}
        .viewer-label{min-width:0;max-width:100%;display:grid;justify-items:center;text-align:center;gap:5px;line-height:1.6}
        .viewer-label>span{max-width:100%;overflow:auto;overflow-wrap:anywhere;max-height:clamp(40px,10dvh,120px);white-space:normal;scrollbar-width:thin}
        .viewer .viewer-label .viewer-filename{display:flex;align-items:baseline;max-width:100%;min-width:0;min-height:28px;font:inherit;justify-self:center;white-space:nowrap;color:inherit}
        .viewer-filename span:first-child{overflow:hidden;text-overflow:ellipsis;min-width:0}
        .viewer-filename span:last-child{flex:none}
        .viewer-label:has(.viewer-filename[aria-expanded=true])>span{max-height:8dvh}
        .viewer-label small{font:12px/1.3 var(--font-mono,monospace);color:#d5d5d3;white-space:nowrap}
        .viewer .viewer-label>span:focus-visible,.viewer button:focus-visible{background:#333;color:#fff;outline:none}
      `}</style>
      <button onClick={exit} aria-label="关闭图片">
        ×
      </button>
      <img
        key={index}
        src={photo.src}
        alt={photo.alt}
        ref={picture}
        onLoad={enter}
        referrerPolicy="no-referrer"
        draggable={false}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || closing.current) return;
          e.preventDefault();
          root.current?.querySelector("button")?.focus({ preventScroll: true });
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
          el.getAnimations().forEach((a) => a.cancel());
        }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (!start || !e.isPrimary) return;
          const dx = e.clientX - start.x,
            dy = e.clientY - start.y;
          if (motion())
            e.currentTarget.style.transform =
              Math.abs(dx) > Math.abs(dy) && photos.length > 1
                ? "translateX(" + dx + "px)"
                : "translateY(" + dy * 0.5 + "px)";
        }}
        onPointerUp={(e) => {
          const start = drag.current;
          if (!start || !e.isPrimary) return;
          const dx = e.clientX - start.x,
            dy = e.clientY - start.y;
          drag.current = null;
          if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 75) {
            exit();
            return;
          }
          if (
            photos.length > 1 &&
            Math.abs(dx) > Math.abs(dy) &&
            (Math.abs(dx) > 65 ||
              (Math.abs(dx) > 26 &&
                Math.abs(dx) / (e.timeStamp - start.time) > 0.36))
          ) {
            move(dx > 0 ? -1 : 1);
            return;
          }
          if (Math.hypot(dx, dy) < 5) {
            exit();
            return;
          }
        }}
        onLostPointerCapture={(e) => {
          drag.current = null;
          const el = e.currentTarget;
          if (!el.style.transform || closing.current) return;
          const from = el.style.transform;
          el.style.transform = "";
          if (motion())
            el.animate([{ transform: from }, { transform: "none" }], {
              duration: 220,
              easing: "ease-out",
            });
        }}
      />
      <div>
        {photos.length > 1 && (
          <button aria-label="上一张" onClick={() => move(-1)}>
            ←
          </button>
        )}
        <div className="viewer-label" aria-live="polite" aria-atomic="true">
          {photo.alt && <Caption key={index} text={photo.alt} />}
          <small>
            {index + 1} / {photos.length}
          </small>
        </div>
        {photos.length > 1 && (
          <button aria-label="下一张" onClick={() => move(1)}>
            →
          </button>
        )}
      </div>
    </div>
  );
}
