// Run with the local gallery on port 4527 and playwright-core available to Node.
const { chromium } = require("playwright-core");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = require("./test-profile.cjs")();
    let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.setDefaultTimeout(4500);
    const base =
      process.env.RASTER_URL ||
      "http://127.0.0.1:" + (process.env.PORT || 4527);
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);
    await p.addInitScript(() => {
      localStorage.setItem("raster-motion-lang", "zh");
      localStorage.setItem("raster-auto-demo", "off");
    });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async () => {
            throw Error("clipboard denied for fallback test");
          },
        },
      }),
    );
    const fields =
      require("node:path").resolve(
        __dirname,
        "../src/components/demos/fields",
      ) + "/";
    const routes = require(fields + "routes.json");
    const slugs = Object.keys(routes).filter(
      (k) =>
        /<input|<textarea|contentEditable/.test(
          fs.readFileSync(fields + k + ".tsx", "utf8"),
        ) &&
        !fs
          .readFileSync(fields + k + ".tsx", "utf8")
          .includes("const searchable = false"),
    );
    await p.goto(base + "/collection");
    await wait(700);
    await p.addStyleTag({
      content: ".collection .stage{content-visibility:visible!important}",
    });
    const inspect = async () =>
      p.evaluate(
        async ({ slugs, routes }) => {
          const report = {};
          const delay = (ms) => new Promise((r) => setTimeout(r, ms));
          const border = (n) => {
            let s = getComputedStyle(n);
            return (
              ["Top", "Right", "Bottom", "Left"].some(
                (x) =>
                  parseFloat(s["border" + x + "Width"]) &&
                  s["border" + x + "Color"] !== "transparent" &&
                  s["border" + x + "Color"] !== "rgba(0, 0, 0, 0)",
              ) || s.outlineStyle !== "none"
            );
          };
          const stages = Array.from(
            document.querySelectorAll(".collection .stage"),
          );
          const framed = stages
            .filter((s) => [...s.querySelectorAll("*:not(svg *)")].some(border))
            .map((n) => n.dataset.case);
          for (const k of slugs) {
            const el = document.querySelector("#show-" + k + " .stage");
            report[k] = {};
            function measure() {
              for (let n of el.querySelectorAll(
                "input,textarea,[contenteditable=true]",
              )) {
                if (!n.getClientRects().length || n.closest("[inert]"))
                  continue;
                n.focus({ preventScroll: true });
                if (document.activeElement !== n) continue;
                report[k][n.getAttribute("aria-label") || n.tagName] = [
                  border(n),
                  getComputedStyle(n).outlineStyle,
                ];
              }
            }
            measure();
            for (const step of routes[k]) {
              if (Object.keys(report[k]).length && k !== "image-insert") break;
              el.querySelectorAll("button")[step.index]?.click();
              await delay(80);
              measure();
            }
          }
          return { total: stages.length, framed, report };
        },
        { slugs, routes },
      );
    for (let theme of ["light", "dark"]) {
      if (theme === "dark") {
        await click('[aria-label="深色模式"]');
        await wait(650);
        await p.reload();
        await wait(750);
        await p.addStyleTag({
          content: ".collection .stage{content-visibility:visible!important}",
        });
      }
      const r = await inspect();
      const missing = slugs.filter((s) => !Object.keys(r.report[s]).length);
      const issues = slugs.filter((s) =>
        Object.values(r.report[s]).some((a) => a[0]),
      );
      console.log(
        theme,
        r.total,
        r.framed,
        "missing",
        missing,
        "issues",
        issues,
        "fields",
        Object.values(r.report).flatMap(Object.keys).length,
      );
      assert.equal(r.total, 209);
      assert.equal(slugs.length, 21);
      assert.deepEqual(missing, []);
      assert.deepEqual(issues, []);
      assert.deepEqual(r.framed, []);
      assert.equal(Object.values(r.report).flatMap(Object.keys).length, 22);
    }
    await p.goto(base + "/motion/list-to-detail");
    await click(".album button");
    await wait(500);
    const borders = await q(".album *").evaluateAll(
      (nodes) =>
        nodes.filter((n) => getComputedStyle(n).borderTopWidth !== "0px")
          .length,
    );
    assert.equal(borders, 0);
    await p.goto(base + "/motion/option-search");
    await click(".stage [aria-haspopup=listbox]");
    await q(".stage input").waitFor();
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    assert.equal(
      await q(".stage [aria-haspopup=listbox]")
        .first()
        .getAttribute("aria-expanded"),
      "false",
    );
    await p.keyboard.press("Tab");
    assert(
      await p.evaluate(
        () =>
          document.activeElement.matches(":focus-visible") &&
          getComputedStyle(document.activeElement).outlineStyle !== "none",
      ),
    );
    await p.goto(base + "/collection");
    await wait(650);
    const search = q(".find-pattern input");
    await search.fill("no-such-component-xyz");
    await q(".surprise:disabled").waitFor();
    assert.equal(
      await q(".surprise").evaluate((n) => getComputedStyle(n).boxShadow),
      "none",
    );
    await search.fill("first-line");
    await wait(400);
    await click("#show-first-line .caption");
    await click(".sheet .stage button");
    const edit = q(".sheet textarea");
    await edit.fill("正文输入");
    assert.equal(
      await edit.evaluate((n) => getComputedStyle(n).outlineStyle),
      "none",
    );
    await p.keyboard.press("Escape");
    await q(".sheet").waitFor({ state: "hidden" });
    await p.emulateMedia({ forcedColors: "active" });
    await search.focus();
    assert.equal(
      await q(".find-pattern").evaluate(
        (n) => getComputedStyle(n).outlineStyle,
      ),
      "solid",
    );
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
