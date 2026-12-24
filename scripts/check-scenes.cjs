const { chromium } = require("playwright-core");
const check = require("./test-profile.cjs");
const assert = require("node:assert/strict");
const fs = require("fs");
const base = "http://127.0.0.1:" + (process.env.PORT || 4527);
// Observe the rendered preview before it retires. A moving pointer alone is not success.
const expected = {
  "simple-select": (t) => t.states.includes("119") && t.reopened,
  "option-search": (t) =>
    t.queries.join(",") === "1,12,120" && t.choice.includes("120"),
  "tool-cluster": (t) =>
    t.tools.includes("页码") && t.group === "页面" && t.reopened,
  "standard-tabs": (t) => t.states.includes("23") && t.states.at(-1) === "22",
  "confirm-dialog": (t) => t.scrolled && t.states.at(-1) === "1",
  "side-drawer": (t) =>
    t.states.includes("59") && t.current === "60" && t.reopened,
  "faq-panel": (t) => t.states.includes("12") && t.answer,
  "tag-fold": (t) =>
    t.scrolled && t.states.includes("1") && t.states.at(-1) === "0",
  breadcrumb: (t) => t.scrolled && t.states.at(-1) === "9",
  "loop-gallery": (t) =>
    t.states.includes("60") &&
    t.states.at(-1) === "0" &&
    t.lastPage &&
    !t.wrongTotal,
};
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = check();
    const p = await b.newPage({
      viewport: { width: Number(process.env.WIDTH) || 1280, height: 880 },
    });
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (s) => (window.copied = s) },
      });
    });
    const failed = [];
    const q = (s) => p.locator(s);
    const list = Object.keys(expected);
    for (const name of list) {
      await p.goto(base + "/?check=" + name + "#case-" + name);
      const scenes = q(".sheet [aria-label=切换场景] button");
      await scenes.last().click();
      await q('.sheet .stage-content [data-study="' + name + '"]').waitFor();
      await q(".sheet .share-row button").click();
      const link = await p.evaluate(() => window.copied);
      assert.equal(link, base + "/motion/" + name + "?scene=stress");
      await q(".sheet .take-code").click();
      assert(
        (await p.evaluate(() => window.copied)).includes('sceneId = "stress"'),
      );
      const fresh = await b.newPage({ viewport: p.viewportSize() });
      await fresh.addInitScript(() =>
        localStorage.setItem("raster-auto-demo", "off"),
      );
      await fresh.goto(link);
      await fresh.waitForSelector(
        '[aria-label="切换场景"] button:last-of-type[aria-selected=true]',
        { timeout: 8000 },
      );
      await fresh.close();
      await p.evaluate(() => {
        const result = (window.trace = {
          states: [],
          queries: [],
          tools: [],
          choice: "",
          clicks: [],
          missed: [],
        });
        const preview = ".sheet .guide-preview";
        document.addEventListener(
          "input",
          (e) => {
            if (e.target.closest(preview)) result.queries.push(e.target.value);
          },
          true,
        );
        document.addEventListener(
          "scroll",
          (e) => {
            if (!e.target.closest?.(preview) || !e.target.scrollTop) return;
            if (
              e.target.scrollTop + e.target.clientHeight >=
              e.target.scrollHeight - 2
            ) {
              result.scrolled = true;
              if (e.target.matches(".question-list p")) result.answer = true;
            }
          },
          true,
        );
        document.addEventListener(
          "click",
          (e) => {
            const a = e.target.closest(preview),
              btn = e.target.closest("button");
            if (!a || !btn) return;
            const r = btn.getBoundingClientRect(),
              x = r.x + r.width / 2,
              y = r.y + r.height / 2;
            const label = btn.innerText.trim().slice(0, 22);
            result.clicks.push(label);
            if (btn.hasAttribute("data-tool")) result.tools.push(label);
            for (
              let n = btn.parentElement;
              n && n !== a.parentElement;
              n = n.parentElement
            ) {
              const b = n.getBoundingClientRect(),
                css = getComputedStyle(n);
              if (
                (css.overflowX !== "visible" && (x < b.left || x > b.right)) ||
                (css.overflowY !== "visible" && (y < b.top || y > b.bottom))
              )
                result.missed.push(label);
            }
          },
          true,
        );
        const timer = setInterval(() => {
          const a = document.querySelector(preview);
          if (!a) return;
          const state = a.querySelector(".rm-field")?.dataset.state;
          if (state !== result.states.at(-1)) result.states.push(state);
          if (a.querySelector('[data-tool="selected"]'))
            result.group = a.querySelector(
              "[role=tab][aria-selected=true]",
            )?.innerText;
          if (
            result.clicks.length >= 3 &&
            a.querySelector("[aria-expanded=true]")
          )
            result.reopened = true;
          const cur = a.querySelector("[aria-current=page]");
          if (cur) result.current = cur.dataset.chapter;
          result.choice =
            a.querySelector("[aria-haspopup=listbox]")?.innerText || "";
          if (a.querySelector('[data-print="59"]') && state === "0")
            result.lastPage = true;
          if (a.innerText.includes("060 / 03")) result.wrongTotal = true;
        }, 42);
        window.stopTracking = () => clearInterval(timer);
      });
      await q(".sheet .guide-button").click();
      await p.mouse.move(2, 2);
      await q(".sheet .guide-preview").waitFor({ state: "attached" });
      await q(".sheet .guide-preview").waitFor({
        state: "detached",
        timeout: 17000,
      });
      const trace = await p.evaluate(() => {
        window.stopTracking();
        return window.trace;
      });
      if (!expected[name](trace) || trace.missed.length) failed.push(name);
      console.log(name, JSON.stringify(trace));
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(failed, []);
    console.log(
      "10 tours reached their intended outcomes, with matching links and source",
    );
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
