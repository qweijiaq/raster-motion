import MarkdownIt from "markdown-it";
import { Parser } from "htmlparser2";
import { tex } from "@mdit/plugin-tex";
import deflist from "markdown-it-deflist";
import footnotes from "markdown-it-footnote";
import mark from "markdown-it-mark";
import sub from "markdown-it-sub";
import sup from "markdown-it-sup";
const md = new MarkdownIt({ html: true, linkify: true })
  .use(footnotes)
  .use(deflist)
  .use(mark)
  .use(sub)
  .use(sup);
const esc = md.utils.escapeHtml;
md.use(tex, {
  delimiters: "all",
  render: (source: string, display: boolean) => {
    const tag = display ? "div" : "span";
    return "<" + tag + ' class="tex">' + esc(source.trim()) + "</" + tag + ">";
  },
});
// A repeated reference has one printed number but a separate return target.
md.renderer.rules.footnote_caption = (tokens, i) =>
  "[" + ((tokens[i].meta as { id: number }).id + 1) + "]";
// Literal dollar amounts and protocol fragments in Chinese prose can otherwise
// become one long, unbreakable TeX expression across sentences.
md.core.ruler.after("inline", "dollar_prose", ({ tokens }) => {
  for (const block of tokens)
    for (const part of block.children || []) {
      if (
        part.type !== "math_inline" ||
        part.markup !== "$" ||
        /\\(?:text|mbox|operatorname)\s*\{/.test(part.content)
      )
        continue;
      if (
        /[\p{Script=Han}]{3,}[，。！？；：]|[。！？；][^\\]+[\p{Script=Han}]/u.test(
          part.content,
        )
      ) {
        part.type = "text";
        part.tag = "";
        part.content = "$" + part.content + "$";
      }
    }
});
const allowed = new Set(
  "a abbr b br cite code del em i ins kbd mark q ruby rp rt s samp small span strong sub sup time u var wbr img article aside blockquote caption col colgroup dd div dl dt figcaption figure footer h1 h2 h3 h4 h5 h6 header hr li main ol p pre section table tbody td tfoot th thead tr ul".split(
    " ",
  ),
);
const attrs = new Set(
  "title alt lang dir datetime start scope colspan rowspan".split(" "),
);
// Raw HTML is rebuilt before it reaches the React renderer. Only the parser
// can create the classes, ids and data attributes used by interactive widgets.
function typography(input: string, inline = false) {
  const close = input.match(/^<\/([a-z0-9]+)\s*>$/i);
  if (inline && close)
    return allowed.has(close[1].toLowerCase())
      ? "</" + close[1].toLowerCase() + ">"
      : "";
  let result = "";
  let skipping = 0;
  const parser = new Parser({
    onopentag(tag, attributes) {
      if (
        skipping ||
        [
          "script",
          "style",
          "template",
          "iframe",
          "object",
          "noscript",
        ].includes(tag)
      ) {
        skipping++;
        return;
      }
      if (!allowed.has(tag)) return;
      result += "<" + tag;
      for (const [k, v] of Object.entries(attributes)) {
        if ((k === "src" && tag === "img") || (k === "href" && tag === "a")) {
          if (!md.validateLink(v) || /^(?:data|blob):/i.test(v.trim()))
            continue;
        } else if (!attrs.has(k)) continue;
        result += " " + k + '="' + esc(v) + '"';
      }
      result += ">";
    },
    ontext(str) {
      if (skipping) return;
      result += esc(str);
    },
    onclosetag(tag) {
      if (skipping) {
        skipping--;
        return;
      }
      if (
        !inline &&
        allowed.has(tag) &&
        !["img", "br", "hr", "wbr", "col"].includes(tag)
      )
        result += "</" + tag + ">";
    },
  });
  parser.end(input);
  return result;
}
md.renderer.rules.html_inline = (ts, i) => typography(ts[i].content, true);
md.renderer.rules.html_block = (ts, i) => typography(ts[i].content);
export function fenceInfo(info: string) {
  const raw = info.replace(/[\u200b-\u200f\u2060\ufeff]/g, "").trim();
  const file = raw.match(/(?:^|\s)title=(?:"([^"]*)"|'([^']*)')/);
  const meta = raw.replace(file?.[0] ?? "", " ").trim();
  const ranges = meta.match(/\{([0-9,\s-]+)\}/)?.[1] || "";
  const lang =
    meta
      .replace(/\{[0-9,\s-]+\}/, "")
      .trim()
      .match(/^[\w+#.:-]+/)?.[0]
      .toLowerCase() || "";
  return { lang, file: file?.[1] || file?.[2] || "", ranges };
}
md.renderer.rules.fence = (ts, i) => {
  const { info, content } = ts[i];
  if (fenceInfo(info).lang === "html-book") return typography(content);
  return (
    '<pre data-fence="' +
    esc(info) +
    '"><code>' +
    esc(content) +
    "</code></pre>\n"
  );
};
md.block.ruler.before(
  "html_block",
  "disclosure",
  (s, start, end, silent) => {
    if (s.sCount[start] - s.blkIndent >= 4) return false;
    const line = (i: number) =>
      s.src.slice(s.bMarks[i] + s.tShift[i], s.eMarks[i]).trimEnd();
    const first = line(start);
    const compact = first.match(/^<details(\s+open)?\s*>\s*(.*)$/i);
    const plain = first.match(/^:::\s+(.+)$/);
    if (!compact && !plain) return false;
    let body = start + 1;
    const summary = compact
      ? (compact[2] || (body < end ? line(body++) : "")).match(
          /^<summary>(.+?)<\/summary>(.*)$/i,
        )
      : null;
    if (compact && !summary) return false;
    const title = (plain?.[1] || summary?.[1] || "").trim();
    const tail = summary?.[2].trim() || "";
    const single = tail.match(/^(.*?)<\/details>\s*$/i);
    if (!title || (!single && tail)) return false;
    let stop = body,
      depth = 1,
      fence = "";
    if (!single) {
      for (; stop < end; stop++) {
        const row = line(stop);
        if (row && s.sCount[stop] < s.blkIndent) return false;
        if (fence) {
          if (row.length >= fence.length && !row.replaceAll(fence[0], ""))
            fence = "";
          continue;
        }
        fence = row.match(/^(?:`{3,}|~{3,})/)?.[0] || "";
        if (
          plain
            ? /^:::\s+/.test(row)
            : /^<details\b/i.test(row) && !/<\/details>$/i.test(row)
        )
          depth++;
        if (
          (plain ? row === ":::" : /^<\/details>$/i.test(row)) &&
          --depth === 0
        )
          break;
      }
      if (stop >= end) return false;
    }
    if (silent) return true;
    const open = s.push("reader_fold_open", "section", 1);
    open.map = [start, single ? body : stop + 1];
    open.attrSet("class", plain ? "reader-fold" : "details-fold");
    open.attrSet("data-title", title);
    if (compact?.[1]) open.attrSet("data-open", "true");
    if (single) {
      const inner = s.push("inline", "", 0);
      inner.content = single[1];
      inner.children = [];
    } else {
      const limit = s.lineMax;
      s.lineMax = stop;
      s.md.block.tokenize(s, body, stop);
      s.lineMax = limit;
    }
    s.push("reader_fold_close", "section", -1);
    s.line = single ? body : stop + 1;
    return true;
  },
  { alt: ["paragraph", "blockquote"] },
);

md.core.ruler.before("inline", "margins", ({ tokens }) => {
  let number = 0;
  tokens.forEach((t, i) => {
    if (
      t.type === "blockquote_open" &&
      tokens[i + 1]?.type === "paragraph_open"
    ) {
      const data = tokens[i + 2];
      const alert = data.content.match(
        /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|$)/i,
      );
      if (alert) {
        t.attrSet("data-alert", alert[1].toLowerCase());
        data.content = data.content.slice(alert[0].length);
      }
    }
    if (t.type === "paragraph_open" && tokens[i + 1]?.type === "inline") {
      const body = tokens[i + 1];
      const note = body.content.trim().match(/^\^\^\[([\s\S]+)\]$/);
      if (!note) return;
      t.tag = tokens[i + 2].tag = "aside";
      t.attrSet("data-margin", String(++number));
      body.content = note[1];
    }
  });
});
md.inline.ruler.before("link", "wiki", (s, silent) => {
  if (s.linkLevel || !s.src.startsWith("[[", s.pos)) return false;
  const end = s.src.indexOf("]]", s.pos + 2);
  if (end === -1) return false;
  const raw = s.src.slice(s.pos + 2, end).trim();
  if (!raw || /[\n\r]/.test(raw) || raw.startsWith("stamp:")) return false;
  if (!silent) s.push("wiki", "a", 0).content = raw;
  s.pos = end + 2;
  return true;
});
export function slugOf(title: string) {
  const plain = title.normalize("NFKC").trim().toLowerCase();
  return (
    plain.replace(/[^\p{L}\p{N}\p{M}]+/gu, "-").replace(/^-|-$/g, "") ||
    Array.from(plain, (c) => c.codePointAt(0)?.toString(16)).join("-") ||
    "section"
  );
}
type Heading = { level: number; title: string; id: string };
type Links = Record<string, string>;
md.renderer.rules.wiki = (tokens, i, _, context) => {
  const env = context as { headings: Heading[]; links: Links };
  const raw = tokens[i].content;
  const [path, alias] = raw.split("|").map((s) => s.trim());
  const [title, section] = path.split("#").map((s) => s.trim());
  const current = env.headings.find((h) => h.level === 1);
  const local =
    !title || (!!current && slugOf(title) === slugOf(current.title));
  const name = section || title;
  const heading =
    (!section || local) &&
    env.headings.find((h) => h.id === "md-" + slugOf(name));
  let url = heading ? "#" + heading.id : "";
  if (
    !url &&
    Object.hasOwn(env.links, title) &&
    /^https?:\/\/|^\/(?!\/)/i.test(env.links[title])
  ) {
    url =
      env.links[title].split("#")[0] +
      (section ? "#sec-" + slugOf(section) : "");
  }
  return url
    ? '<a class="wiki-link" href="' +
        esc(url) +
        '">' +
        esc(alias || path) +
        "</a>"
    : '<span class="wiki-missing">[[' + esc(raw) + "]]</span>";
};
const renderLink = md.renderer.rules.link_open;
md.renderer.rules.link_open = (ts, i, opts, env, self) => {
  const link = ts[i];
  if (link.markup === "linkify" || link.markup === "autolink")
    link.attrJoin("class", "auto-link");
  else if (
    Object.values(env?.references || {}).some(
      (r: any) => r.href === link.attrGet("href"),
    )
  )
    link.attrJoin("class", "ref-link");
  return renderLink
    ? renderLink(ts, i, opts, env, self)
    : self.renderToken(ts, i, opts);
};
export function compile(text: string, links: Links = {}) {
  const headings: Heading[] = [];
  const env = { headings, links };
  const tokens = md.parse(text, env);
  const ids = new Set<string>();
  const counters = new Map<string, number>();
  tokens.forEach((t, i) => {
    if (t.level === 0 && t.map && t.nesting === 1)
      t.attrSet("data-source-line", String(t.map[0]));
    if (t.type === "heading_open") {
      const title =
        tokens[i + 1].children
          ?.filter(
            (c) => !c.type.startsWith("html") && c.type !== "footnote_ref",
          )
          .map((c) => c.content)
          .join("") || tokens[i + 1].content;
      const root = "md-" + slugOf(title);
      let id = root,
        n = counters.get(root) || 0;
      do {
        n++;
        id = n === 1 ? root : root + "-" + n;
      } while (ids.has(id));
      ids.add(id);
      counters.set(root, n);
      t.attrSet("id", id);
      headings.push({ level: Number(t.tag[1]), title, id });
    }
    if (
      t.type === "list_item_open" &&
      t.map &&
      /^\[[ xX]\]\s/.test(tokens[i + 2]?.content || "")
    )
      t.attrSet("data-task", String(t.map[0]));
  });
  const cover =
    tokens[0]?.tag === "h1" &&
    tokens[3]?.type === "paragraph_open" &&
    tokens[4]?.children?.length === 1 &&
    tokens[4].children[0].type === "text" &&
    tokens[4].content.length < 42 &&
    tokens[1].content.length <= 5 &&
    tokens[1].children?.length === 1 &&
    tokens[1].children[0].type === "text";
  const jacket = cover
    ? '<div class="md-jacket" data-title="' +
      esc(tokens[1].content) +
      '" data-lead="' +
      esc(tokens[4].content) +
      '" data-id="' +
      esc(headings[0].id) +
      '"></div>'
    : "";
  const body = cover ? tokens.slice(6) : tokens;
  return {
    html: jacket + md.renderer.render(body, md.options, env),
    headings,
    lines: [
      ...(cover ? [0] : []),
      ...body.flatMap((t) =>
        t.level === 0 && t.map && t.nesting >= 0 && t.type !== "inline"
          ? [t.map[0]]
          : [],
      ),
    ],
  };
}
