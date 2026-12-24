import React, { useId, useState, useEffect } from "react";
const symbols = {
  note: ["说明", "M3 4h14v12H3z M6 8h8 M6 12h5"],
  tip: ["提示", "M4 16 16 4M5 4h11v11"],
  important: ["重要", "M10 1v18M2 5l16 10M2 15 18 5"],
  warning: ["警告", "M10 2 19 18H1ZM10 7v5m0 2v1"],
  caution: ["注意", "M6 2h8l4 4v8l-4 4H6l-4-4V6ZM6 10h8"],
};
export function Callout({
  kind,
  children,
}: {
  kind: string;
  children: React.ReactNode;
}) {
  const [label, d] = symbols[kind as keyof typeof symbols];
  return (
    <blockquote className={"advisory is-" + kind} aria-label={label}>
      <div className="alert-heading">
        <svg
          viewBox="0 0 20 20"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden
        >
          <path d={d} />
        </svg>
        {label}
      </div>
      <div className="alert-content">{children}</div>
    </blockquote>
  );
}
export function MarginNote({
  number,
  autoShow,
  children,
}: {
  number: string;
  autoShow?: boolean;
  children: React.ReactNode;
}) {
  const [open, set] = useState(
      () =>
        !!autoShow &&
        typeof window !== "undefined" &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    id = useId();
  return (
    <aside className="author-note">
      <button
        aria-controls={id}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        旁注 {number.padStart(2, "0")}
        <span aria-hidden>＋</span>
      </button>
      <div id={id} className="margin-content">
        <div>
          <span className="margin-no">旁注 {number.padStart(2, "0")}</span>
          {children}
        </div>
      </div>
    </aside>
  );
}
export function SectionLink({ id }: { id: string }) {
  const [status, set] = useState("");
  useEffect(() => {
    if (!status) return;
    const handle = setTimeout(() => set(""), 1900);
    return () => clearTimeout(handle);
  }, [status]);
  return (
    <button
      className="section-link"
      aria-label="复制本节链接"
      onClick={async () => {
        const url = new URL(location.href);
        url.hash = id;
        try {
          await navigator.clipboard.writeText(url.toString());
          set("已复制");
        } catch {
          history.replaceState(history.state, "", url);
          set("链接已在地址栏");
        }
      }}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 20 20"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="m8 6 2.7-2.7a4.25 4.25 0 0 1 6 6L14 12M6 8 3.3 10.7a4.25 4.25 0 0 0 6 6L12 14m-5-1 6-6" />
      </svg>
      <span role="status">{status}</span>
    </button>
  );
}

export function Abbreviation({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, set] = useState(false);
  return (
    <abbr aria-label={title}>
      <button aria-expanded={open} onClick={() => set(!open)}>
        {children}
      </button>
      {open && <span className="abbr-expansion">（{title}）</span>}
    </abbr>
  );
}
