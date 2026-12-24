import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import css from "highlight.js/lib/languages/css";
import xml from "highlight.js/lib/languages/xml";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import bash from "highlight.js/lib/languages/bash";
import go from "highlight.js/lib/languages/go";
import sql from "highlight.js/lib/languages/sql";
import ini from "highlight.js/lib/languages/ini";
import yaml from "highlight.js/lib/languages/yaml";
import markdown from "highlight.js/lib/languages/markdown";
const languages = {
  javascript,
  typescript,
  css,
  xml,
  json,
  python,
  bash,
  go,
  sql,
  ini,
  yaml,
  markdown,
};
for (const [name, lang] of Object.entries(languages))
  hljs.registerLanguage(name, lang);
export function highlightLines(code: string, lang: string) {
  if (!hljs.getLanguage(lang) || code.length > 80000) return null;
  const html = hljs.highlight(code, {
    language: lang,
    ignoreIllegals: true,
  }).value;
  const stack: string[] = [];
  return html.split("\n").map((line) => {
    const start = stack.join("");
    for (const [tag] of line.matchAll(/<span\b[^>]*>|<\/span>/g)) {
      if (tag === "</span>") stack.pop();
      else stack.push(tag);
    }
    return start + line + "</span>".repeat(stack.length);
  });
}
