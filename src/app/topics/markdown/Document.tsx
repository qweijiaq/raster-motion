"use client";
import { Typeset } from "./Typeset";
import { Cover } from "./Cover";
import React, { useState, useMemo, useEffect, useRef, useId } from "react";
import { fenceInfo, slugOf } from "./formatting";
export { compile } from "./formatting";
import { Callout, MarginNote, SectionLink, Abbreviation } from "./Marginalia";
import parse, {
  Element,
  domToReact,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";
import katex from "katex";

function txt(n: DOMNode): string {
  return n.type === "text"
    ? n.data
    : n instanceof Element
      ? n.children.map((x) => txt(x as DOMNode)).join("")
      : "";
}
export function Copy({
  value,
  label = "复制",
}: {
  value: string;
  label?: string;
}) {
  const [status, set] = useState("");
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => set(""), 1800);
    return () => clearTimeout(t);
  }, [status]);
  return (
    <button
      className="md-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("已复制");
        } catch {
          set("未能复制");
        }
      }}
      aria-live="polite"
    >
      {status || label}
    </button>
  );
}
function Code({
  code,
  lang,
  file = "",
  ranges = "",
  original = code,
}: {
  code: string;
  lang: string;
  file?: string;
  ranges?: string;
  original?: string;
}) {
  const [syntax, paint] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    if (lang && lang !== "diff")
      import("./highlight")
        .then(({ highlightLines }) => {
          if (live) paint(highlightLines(code, lang));
        })
        .catch(() => {});
    return () => {
      live = false;
    };
  }, [code, lang]);
  const marked = useMemo(
    () =>
      ranges.split(",", 100).map((part) => {
        const [from, to = from] = part.trim().split("-").map(Number);
        return { from, to };
      }),
    [ranges],
  );
  const inRange = (oneBased: number) =>
    marked.some(
      ({ from, to }) => from > 0 && oneBased >= from && oneBased <= to,
    );

  const lines = code.split("\n"),
    [closed, fold] = useState(lines.length > 8 && !ranges),
    [line, select] = useState(-1);
  return (
    <div
      className={[
        "snippet",
        lang === "diff" ? "patch" : "",
        file ? "named-code" : "",
        ranges ? "marked-code" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        <b>{lang || "text"}</b>
        {file && (
          <span tabIndex={0} className="code-file" aria-label={file}>
            {file}
          </span>
        )}
        <Copy value={original} />
      </div>
      <div className="lines">
        {lines.slice(0, closed ? 5 : undefined).map((l, i) => (
          <div
            key={i}
            data-sign={lang === "diff" ? l[0] : ""}
            data-marked={inRange(i + 1)}
            data-active={line === i}
          >
            <button
              aria-label={"标记第 " + (i + 1) + " 行"}
              aria-pressed={line === i}
              onClick={() => select(line === i ? -1 : i)}
            >
              {i + 1}
            </button>
            {syntax?.[i] ? (
              <code dangerouslySetInnerHTML={{ __html: syntax[i] }} />
            ) : (
              <code>{l || " "}</code>
            )}
          </div>
        ))}
      </div>
      {lines.length > 5 && (
        <button
          aria-expanded={!closed}
          onClick={(e) => {
            if (!closed)
              e.currentTarget.parentElement?.scrollIntoView({
                block: "nearest",
              });
            fold(!closed);
          }}
        >
          {closed ? "展开其余 " + (lines.length - 5) + " 行 ↓" : "收起 ↑"}
        </button>
      )}
    </div>
  );
}
function Fold({
  initial = false,
  details = false,
  title,
  children,
}: {
  title: string;
  initial?: boolean;
  details?: boolean;
  children: React.ReactNode;
}) {
  const [open, set] = useState(initial);
  const id = useId();
  return (
    <section className={details ? "fold native-format" : "fold"}>
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={() => set(!open)}
      >
        {title}
        <span>＋</span>
      </button>
      <div id={id} inert={!open}>
        <div>{children}</div>
      </div>
    </section>
  );
}
function Table({
  element,
  options,
}: {
  element: Element;
  options: HTMLReactParserOptions;
}) {
  const [sort, set] = useState({ col: -1, dir: 1 });
  const ref = useRef<HTMLTableSectionElement>(null);
  const rows = (n: Element) =>
    n.children.filter((x) => x instanceof Element) as Element[];
  const [head, body] = rows(element);
  const align = (cell: Element) =>
    cell?.attribs.style?.match(
      /text-align:\s*(left|right|center)/,
    )?.[1] as React.CSSProperties["textAlign"];
  const headers = rows(rows(head)[0]);
  const values = body ? rows(body) : [];
  const cells = values.map((r, i) => ({ cells: rows(r), i }));
  const ordered =
    sort.col < 0
      ? cells
      : cells.sort(
          (a, b) =>
            sort.dir *
            txt(a.cells[sort.col]).localeCompare(txt(b.cells[sort.col]), "zh", {
              numeric: true,
            }),
        );
  const positions = useRef<number[]>([]);
  React.useLayoutEffect(() => {
    const trs = ref.current?.rows;
    if (!trs || window.matchMedia("(prefers-reduced-motion:reduce)").matches)
      return;
    for (const r of Array.from(trs)) {
      const from = positions.current[Number(r.dataset.index)];
      if (from != null)
        r.animate(
          [
            { transform: "translateY(" + (from - r.offsetTop) + "px)" },
            { transform: "none" },
          ],
          { duration: 330, easing: "cubic-bezier(.2,.7,.2,1)" },
        );
    }
    positions.current = [];
  }, [sort]);
  return (
    <div className="md-table">
      <table>
        <thead>
          <tr>
            {headers.map((h, col) => (
              <th
                scope="col"
                style={{ textAlign: align(h) }}
                key={col}
                aria-sort={
                  sort.col !== col
                    ? "none"
                    : sort.dir === 1
                      ? "ascending"
                      : "descending"
                }
              >
                <button
                  onClick={() => {
                    for (const r of Array.from(ref.current!.rows))
                      positions.current[Number(r.dataset.index)] = r.offsetTop;
                    set({ col, dir: sort.col === col ? -sort.dir : 1 });
                  }}
                >
                  {txt(h)} {sort.col !== col ? "↕" : sort.dir > 0 ? "↑" : "↓"}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={ref}>
          {ordered.map((r) => (
            <tr key={r.i} data-index={r.i}>
              {r.cells.map((c, j) => (
                <td key={j} style={{ textAlign: align(c) }}>
                  {domToReact(c.children as DOMNode[], options)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Diagram({ source }: { source: string }) {
  const [zoom, enlarge] = useState(false);
  const title = source.match(/^\s*accTitle\s*:\s*([^\n]+)/im)?.[1] || "流程图";
  const [svg, set] = useState(""),
    box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let live = true;
    Promise.all([import("beautiful-mermaid"), import("dompurify")])
      .then(([mod, p]) => {
        if (!live) return;
        if (
          source.length > 6000 ||
          /classDef|linkStyle|\bstyle\b|%%\{|url\s*\(|[<>]script/i.test(source)
        )
          throw Error();
        if (/^\s*---/.test(source)) throw Error();
        const raw = mod.renderMermaidSVG(
          source.replace(/^\s*accTitle\s*:[^\n]*/gim, ""),
          {
            transparent: true,
            font: "Arial",
          },
        );
        set(
          p.default.sanitize(raw, {
            USE_PROFILES: { svg: true },
            FORBID_TAGS: [
              "style",
              "image",
              "use",
              "a",
              "foreignObject",
              "animate",
              "set",
            ],
            FORBID_ATTR: ["style", "href", "xlink:href"],
          }),
        );
      })
      .catch(() => {
        if (live) set("error");
      });
    return () => {
      live = false;
    };
  }, [source]);
  useEffect(() => {
    const root = box.current;
    if (!root) return;
    root.querySelectorAll<SVGGElement>(".node").forEach((el) => {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-pressed", "false");
    });
  }, [svg]);
  function choose(e: React.SyntheticEvent) {
    const target = (e.target as ElementType).closest(".node");
    if (!target) return;
    const active = target.getAttribute("aria-pressed") !== "true";
    const id = target.getAttribute("data-id");
    box.current
      ?.querySelectorAll(".node")
      .forEach((n) =>
        n.setAttribute("aria-pressed", String(n === target && active)),
      );
    box.current?.querySelectorAll<SVGElement>(".edge").forEach((n) => {
      n.style.opacity =
        !active || n.dataset.from === id || n.dataset.to === id ? "1" : ".18";
    });
  }
  return (
    <div className="flow" data-zoom={zoom}>
      {svg && svg !== "error" && (
        <button
          className="zoom-flow"
          aria-label={"缩放图表 " + title}
          aria-pressed={zoom}
          onClick={() => enlarge(!zoom)}
        >
          {title}　{zoom ? "缩小 ↙" : "放大 ↗"}
        </button>
      )}
      {svg === "error" ? (
        <>
          <p>此图暂时无法绘制，已保留源代码。</p>
          <Code code={source} lang="mermaid" />
        </>
      ) : svg ? (
        <div
          ref={box}
          className="diagram-window"
          onClick={choose}
          onKeyDown={(e) => {
            if (["Enter", " "].includes(e.key)) {
              e.preventDefault();
              choose(e);
            }
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        "正在排布图表…"
      )}
    </div>
  );
}
type ElementType = HTMLElement | SVGElement;
function Equation({
  code,
  inline = false,
}: {
  code: string;
  inline?: boolean;
}) {
  const [zoom, set] = useState(false);
  const html = useMemo(() => {
    try {
      return katex.renderToString(code, {
        throwOnError: true,
        displayMode: !inline,
        trust: false,
        maxExpand: 300,
        maxSize: 12,
      });
    } catch {
      return "";
    }
  }, [code, inline]);
  if (inline)
    return html ? (
      <span
        className="math-inline"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    ) : (
      <code className="math-inline">{code}</code>
    );
  return (
    <div className="equation">
      <button
        aria-label="缩放公式"
        aria-pressed={zoom}
        onClick={() => set(!zoom)}
      >
        {html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : code}
      </button>
    </div>
  );
}
export type Photo = { src: string; alt: string };
function PhotoGroup({
  photos,
  open,
}: {
  photos: Photo[];
  open: Props["open"];
}) {
  const [expanded, expand] = useState(false);
  const large = photos.length > 3;
  const group = useRef<HTMLElement>(null);
  const limit = 6;
  return (
    <figure
      ref={group}
      className={photos.length > 1 ? "strip" : "single"}
      data-grid={large}
    >
      <div>
        {photos.slice(0, expanded ? photos.length : limit).map((photo, i) => (
          <PhotoButton
            key={photo.src + i}
            photo={photo}
            open={() => open(photos, i, document.activeElement as HTMLElement)}
          />
        ))}
      </div>
      <figcaption>
        {!large ? (
          photos.map((x) => x.alt).join("　/　")
        ) : (
          <>
            <span>共 {photos.length} 张图</span>
            {photos.length > limit && (
              <button
                aria-expanded={expanded}
                onClick={() => {
                  expand(!expanded);
                  requestAnimationFrame(() => {
                    const el = group.current;
                    if (expanded) el?.scrollIntoView({ block: "nearest" });
                    else {
                      const next = el?.querySelectorAll<HTMLButtonElement>(
                        ":scope > div > button",
                      )[limit];
                      next?.focus({ preventScroll: true });
                      next?.scrollIntoView({ block: "nearest" });
                    }
                  });
                }}
              >
                {expanded
                  ? "收起图组"
                  : "展开其余 " + (photos.length - limit) + " 张"}
              </button>
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}
function PhotoButton({ photo, open }: { photo: Photo; open: () => void }) {
  const [enabled, set] = useState(false),
    [failed, fail] = useState(false);
  const local = /^\/plates\/[a-z]+\.jpg$/.test(photo.src);
  if (failed || (!local && !/^https?:\/\//i.test(photo.src)))
    return <span>图片不可用 · {photo.alt}</span>;
  if (!local && !enabled)
    return (
      <button className="md-copy" onClick={() => set(true)}>
        加载外部图片 · {photo.alt || "图片"}
      </button>
    );
  return (
    <button
      className="md-photo"
      onClick={open}
      aria-label={"放大图片 " + photo.alt}
    >
      <img
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => fail(true)}
        src={photo.src}
        alt={photo.alt}
      />
    </button>
  );
}
type Props = {
  html: string;
  toggle: (line: number) => void;
  open: (photos: Photo[], index: number, trigger: HTMLElement) => void;
  prefix?: string;
};
export const Document = React.memo(function Document({
  html,
  toggle,
  open,
  prefix = "",
}: Props) {
  const options: HTMLReactParserOptions = {
    replace(n, position) {
      if (!(n instanceof Element)) return;
      const tag = n.name,
        attr = n.attribs,
        children = n.children as DOMNode[],
        inner = () => domToReact(children, options);
      if (attr.class === "md-jacket")
        return (
          <Cover
            id={attr["data-id"]}
            title={attr["data-title"]}
            lead={attr["data-lead"]}
          />
        );
      if (tag === "abbr" && attr.title)
        return <Abbreviation title={attr.title}>{inner()}</Abbreviation>;
      if (attr.class === "tex")
        return <Equation inline={tag === "span"} code={txt(n)} />;
      if (attr["data-margin"])
        return (
          <MarginNote
            autoShow={prefix === "example-"}
            number={attr["data-margin"]}
          >
            {inner()}
          </MarginNote>
        );
      if (attr["data-alert"])
        return <Callout kind={attr["data-alert"]}>{inner()}</Callout>;
      if (tag === "section" && attr["data-title"] !== undefined)
        return (
          <Fold
            key={position + attr["data-title"] + attr["data-open"]}
            title={attr["data-title"]}
            initial={!!attr["data-open"]}
            details={attr.class === "details-fold"}
          >
            {inner()}
          </Fold>
        );
      if (/^h[1-6]$/.test(tag) && attr.id) {
        return React.createElement(
          tag,
          { id: prefix + attr.id },
          inner(),
          !prefix && tag !== "h1" ? <SectionLink id={attr.id} /> : null,
        );
      }
      if (tag === "pre") {
        const { lang, file, ranges } = fenceInfo(attr["data-fence"] || "");
        const code = txt(n).replace(/\n$/, "");
        if (
          lang === "typeset" &&
          code.trim() &&
          Array.from(code.trim()).length <= 45
        )
          return <Typeset source={code} />;
        if (["math", "latex", "tex"].includes(lang))
          return (
            <div className="math-fence">
              <Equation code={code} />
            </div>
          );
        if (lang === "mermaid")
          return <Diagram key={position + code} source={code} />;
        return (
          <Code
            key={position + lang + code + ranges}
            code={code}
            lang={lang.replace(/^run:/, "")}
            original={txt(n)}
            file={file}
            ranges={ranges}
          />
        );
      }
      if (tag === "table") {
        const parts = children.filter(
          (c): c is Element => c instanceof Element,
        );
        const head =
          parts[0]?.name === "thead"
            ? parts[0].children.find((c) => c instanceof Element)
            : null;
        const columns =
          head instanceof Element
            ? head.children.filter((c) => c instanceof Element).length
            : 0;
        const uniform =
          parts.length <= 2 &&
          (!parts[1] ||
            (parts[1].name === "tbody" &&
              parts[1].children.every(
                (r) =>
                  !(r instanceof Element) ||
                  r.children.filter((c) => c instanceof Element).length ===
                    columns,
              )));
        if (
          columns &&
          uniform &&
          head instanceof Element &&
          !head.children.some(
            (c) =>
              c instanceof Element && (c.attribs.colspan || c.attribs.rowspan),
          ) &&
          parts[0].children.filter((c) => c instanceof Element).length === 1
        )
          return (
            <Table
              key={"table-" + position + "-" + columns}
              element={n}
              options={options}
            />
          );
        return (
          <div className="md-table publication-table">
            <table>{inner()}</table>
          </div>
        );
      }
      if (
        tag === "code" &&
        n.parent instanceof Element &&
        n.parent.name === "a"
      )
        return <code>{inner()}</code>;
      if (tag === "code")
        return (
          <span className="inline-copy">
            <Copy label={txt(n)} value={txt(n)} />
          </span>
        );
      if (tag === "li" && attr["data-task"] !== undefined) {
        const label = txt(n).trim(),
          done = /^\[[xX]\]/.test(label);
        const first = children.find(
          (c) =>
            (c.type === "text" && c.data.trim()) ||
            (c instanceof Element && c.name === "p"),
        );
        const text = first instanceof Element ? first.children[0] : first;
        if (text?.type === "text")
          text.data = text.data.replace(/^\s*\[.\]\s*/, "");
        return (
          <li className="task" data-done={done}>
            <button
              role="checkbox"
              aria-checked={done}
              aria-label={label.slice(3)}
              onClick={() => toggle(Number(attr["data-task"]))}
            >
              {done ? "✓" : ""}
            </button>
            <div>{inner()}</div>
          </li>
        );
      }
      if (tag === "a") {
        let href = attr.href || "";
        if (!/^(https?:\/\/|mailto:|#|\/(?!\/)|\.\.?\/)/i.test(href))
          return <span>{inner()}</span>;
        const hash = href.startsWith("#");
        if (hash && !/^#(?:fn(?:ref)?\d|md-|h-\d+$)/.test(href)) {
          try {
            href =
              "#md-" +
              slugOf(decodeURIComponent(href.slice(1)).replace(/^sec-/, ""));
          } catch {
            return <span>{inner()}</span>;
          }
        }
        const preview = hash
          ? null
          : href.replace(/^https?:\/\//i, "").split("/")[0];
        return (
          <a
            href={hash ? "#" + prefix + href.slice(1) : href}
            id={attr.id ? prefix + attr.id : undefined}
            className={attr.class}
            aria-label={
              attr.class === "footnote-backref"
                ? "返回脚注的第 " +
                  (Number(href.split(":")[1] || 0) + 1) +
                  " 处引用"
                : undefined
            }
            target={hash ? undefined : "_blank"}
            rel="noopener noreferrer"
            data-target={preview}
          >
            {inner()}
          </a>
        );
      }
      if (prefix && attr.id)
        return React.createElement(
          tag,
          { id: prefix + attr.id, className: attr.class },
          inner(),
        );
      if (
        tag === "p" &&
        children.every((c) =>
          c.type === "text"
            ? !c.data.trim()
            : c instanceof Element && c.name === "img",
        ) &&
        children.some((c) => c instanceof Element)
      ) {
        const photos = children
          .filter((c) => c instanceof Element)
          .map((c) => ({
            src: (c as Element).attribs.src,
            alt: (c as Element).attribs.alt,
          }));
        return <PhotoGroup photos={photos} open={open} />;
      }
      if (tag === "img") {
        const photo = { src: attr.src, alt: attr.alt };
        return (
          <PhotoButton
            photo={photo}
            open={() => open([photo], 0, document.activeElement as HTMLElement)}
          />
        );
      }
    },
  };
  return <>{parse(html, options)}</>;
});
