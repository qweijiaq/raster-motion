const { chromium } = require("playwright-core"),
  { execSync } = require("child_process"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const prev = execSync("ps ax -o command", { encoding: "utf8" });
  const b = await chromium.launch({ channel: "chrome" });
  let line = execSync("ps ax -o command", { encoding: "utf8" })
    .split("\n")
    .find(
      (l) =>
        !prev.includes(l) &&
        l.startsWith(
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --",
        ) &&
        l.includes("--remote-debugging-pipe"),
    );
  let dir = line.match(/--user-data-dir=(\S+)/)[1];
  console.log(dir, line.includes("--use-mock-keychain"));
  try {
    let p = await b.newPage({ viewport: { width: 1440, height: 960 } });
    p.setDefaultTimeout(4500);
    const base =
      "http://127.0.0.1:" + (process.env.PORT || 4527) + "/topics/markdown";
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);
    assert(line.includes("--use-mock-keychain"));
    const mode = async (name) => {
      await p.getByRole("tab", { name, exact: true }).click();
      await wait(260);
    };
    const log = (m) => console.log(m);
    await p.goto(base);
    await wait(760);
    const text = async (s) => q(s).first().innerText();
    assert.equal(await text(".paper h1"), "字与留白");
    for (let s of [
      ".paper h6",
      ".paper strong",
      ".paper em",
      ".paper s",
      ".paper sup",
      ".paper sub",
      ".paper mark",
      ".paper hr",
      ".paper ol",
      ".paper ul ul",
      ".paper .task",
      ".paper .snippet",
      ".paper .patch",
      ".paper .fold",
      ".paper .md-table",
      ".paper .flow .node",
      ".paper .equation .katex",
      ".paper .footnote-ref",
    ])
      await q(s).first().waitFor({ state: "attached" });
    // Switching tabs must anchor both panes to the block being read.
    for (const width of [1440, 390]) {
      await p.setViewportSize({ width, height: 900 });
      const table = q(".paper .md-table").first();
      await table.evaluate((el) =>
        scrollBy({
          top: el.getBoundingClientRect().top - 115,
          behavior: "instant",
        }),
      );
      await wait(230);
      const y = () => table.evaluate((el) => el.getBoundingClientRect().top);
      const before = await y();
      await mode("拆解");
      assert.equal(await text(".study h3"), "表格");
      await mode("阅读");
      const after = await y();
      assert(Math.abs(after - before) < 2);
      await mode("源码");
      const source = await q("textarea").evaluate((e) => ({
        line: e.value.slice(e.selectionStart).split("\n")[0],
        offset: e.scrollTop,
      }));
      assert.match(source.line, /字号.*版心宽度/);
      assert(source.offset > 0);
      assert((await y()) > (width < 800 ? 385 : 85));
      await mode("阅读");
      assert(Math.abs((await y()) - before) < 3);
      log({ width, before, after, source });
    }
    const rule = q(".proof-ruler");
    await rule.scrollIntoViewIfNeeded();
    const rect = await rule.boundingBox();
    await p.mouse.move(rect.x + 3, rect.y + 10);
    await p.mouse.down();
    await p.mouse.move(rect.x + rect.width - 1, rect.y + 10, { steps: 12 });
    await p.mouse.up();
    assert.equal(await rule.getAttribute("aria-valuenow"), "18");
    await rule.press("Home");
    assert.equal(await rule.getAttribute("aria-valuenow"), "9");
    assert(
      await rule
        .locator("span")
        .last()
        .evaluate((el) => {
          const r = new Range();
          r.selectNodeContents(el);
          return r.getClientRects().length === 1;
        }),
    );
    await rule.press("ArrowRight");
    assert.equal(await rule.getAttribute("aria-valuenow"), "10");
    await q(".strip .md-photo").first().click();
    await wait(460);
    const img = await q(".viewer img").boundingBox();
    await p.mouse.move(img.x + img.width * 0.8, img.y + img.height * 0.5);
    await p.mouse.down();
    await p.mouse.move(img.x + img.width * 0.2, img.y + img.height * 0.5, {
      steps: 10,
    });
    await p.mouse.up();
    assert.equal(await q(".viewer img").getAttribute("alt"), "水面");
    await p.keyboard.press("Escape");
    await q(".viewer").waitFor({ state: "detached" });
    assert(
      await q(".strip .md-photo")
        .first()
        .evaluate((e) => document.activeElement === e),
    );
    await mode("拆解");
    await p.getByText("全部样张", { exact: true }).click();
    await q(".reader-pop.samples button").nth(30).click();
    assert.equal(await text(".study h3"), "行长实验");
    await p.getByText("改写样张", { exact: true }).click();
    await q(".study-input").fill("**临时改写**");
    assert.equal(await text(".example strong"), "临时改写");
    await p.getByText("恢复原样", { exact: true }).click();
    assert.equal(await q(".example .proof-ruler").count(), 1);
    await p.getByText("回到正文 ↗", { exact: true }).click();
    await wait(200);
    assert(
      await q(".typeset").evaluate(
        (e) => Math.abs(e.getBoundingClientRect().top - 98) < 3,
      ),
    );
    await p.setViewportSize({ width: 1440, height: 960 });
    await p.getByRole("button", { name: "查找", exact: true }).click();
    await q(".md-find").fill("合适的行长取决于眼前这段文字。 散文");
    await wait(200);
    assert.match(await text(".reader-pop span"), /1\/1/);
    await p.keyboard.press("Escape");
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    log("line length, swipe, focus return, isolated editing, inline search OK");
    await click(".essay-cover button");
    assert.equal(
      await q(".essay-cover button").getAttribute("aria-pressed"),
      "true",
    );
    await click(".strip button");
    await p.keyboard.press("ArrowRight");
    assert.equal(await q(".viewer img").getAttribute("alt"), "水面");
    await p.keyboard.press("Escape");
    await q(".viewer").waitFor({ state: "detached" });
    assert.equal(await q(".viewer").count(), 0);
    await click(".md-table th button");
    await click(".md-table th button");
    assert.equal(await text(".md-table td"), "20 px");
    // The stock block now names lines past the fifth, so it starts open.
    assert.equal(await q(".named-code .lines>div").count(), 11);
    await click(".snippet>button");
    assert.equal(await q(".named-code .lines>div").count(), 5);
    await click(".snippet>button");
    assert.equal(await q(".snippet:not(.patch) .lines>div").count(), 11);
    await click(".lines button");
    assert.equal(
      await q(".lines button").first().getAttribute("aria-pressed"),
      "true",
    );
    await click(".fold>button");
    assert.equal(
      await q(".fold:not(.native-format)>button").getAttribute("aria-expanded"),
      "true",
    );
    await click(".equation button");
    assert.equal(
      await q(".equation button").first().getAttribute("aria-pressed"),
      "true",
    );
    await click(".flow .node");
    assert.equal(
      await q(".flow .node").first().getAttribute("aria-pressed"),
      "true",
    );
    await click(".footnote-ref a");
    await wait(850);
    assert.equal(await p.evaluate(() => document.activeElement.id), "fn1");
    await click(".footnote-backref");
    await wait(950);
    assert.equal(await p.evaluate(() => document.activeElement.id), "fnref1");
    log("article interactions OK");
    await click(".focus-reader");
    assert(await q(".reader-nav").isHidden());
    await p.keyboard.press("Escape");
    assert(await q(".reader-nav").isVisible());
    await p.getByRole("button", { name: "查找", exact: true }).click();
    await q(".md-find").fill("版心");
    await wait(260);
    assert(
      await p.evaluate(() => CSS.highlights.get("essay-results").size > 1),
    );
    await p.keyboard.press("Enter");
    assert.match(await text(".reader-pop span"), /^2\//);
    await p.keyboard.press("Escape");
    await p.getByRole("button", { name: "排版", exact: true }).click();
    await click('[aria-label="增大字号"]');
    assert.equal(
      await q(".paper").evaluate((e) => getComputedStyle(e).fontSize),
      "19px",
    );
    await p.keyboard.press("Escape");
    await q(".paper>p")
      .first()
      .evaluate((el) => {
        let r = new Range();
        r.setStart(el.firstChild, 0);
        r.setEnd(el.firstChild, 5);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        el.dispatchEvent(new Event("pointerup", { bubbles: true }));
      });
    await q(".md-selection input").fill("试读");
    await click(".md-selection button");
    assert.match(await text(".note"), /试读/);
    await q(".task button").nth(1).click();
    assert.equal(
      await q(".task button").nth(1).getAttribute("aria-checked"),
      "true",
    );
    await mode("源码");
    assert((await q("textarea").inputValue()).includes("[x] 放大字号"));
    await p.reload();
    await wait(780);
    assert.match(await text(".note"), /试读/);
    assert.equal(
      await q(".task button").nth(1).getAttribute("aria-checked"),
      "true",
    );
    log("search, type, tasks, annotations & reload OK");
    await mode("拆解");
    const rows = q(".reader-nav>button");
    assert.equal(await rows.count(), 57);
    const formats = JSON.parse(
      require("node:child_process").execFileSync(
        process.execPath,
        [
          "--experimental-strip-types",
          "--no-warnings",
          "--input-type=module",
          "-e",
          'import {recipes} from "./src/app/topics/markdown/catalog.ts";console.log(JSON.stringify(recipes.map(r=>r[0])))',
        ],
        { encoding: "utf8" },
      ),
    );
    for (let i = 0; i < 57; i++) {
      await rows.nth(i).click();
      const title = await text(".study h3");
      assert((await rows.nth(i).innerText()).includes(title), title);
      if (i < 31 || i >= 35) {
        await q(".sample-row button").filter({ hasText: "重播" }).click();
        assert(
          await q(".paper").evaluate(
            (el, s) => !!el.querySelector(s),
            formats[i],
          ),
          "Missing in article: " + title,
        );
        assert(
          await q(".example").evaluate(
            (el, s) => !!el.querySelector(s),
            formats[i],
          ),
          "Missing in study: " + title,
        );
        assert(
          await q(".example").evaluate(
            (el, index) =>
              el
                .getAnimations({ subtree: true })
                .some((a) =>
                  a.animationName?.startsWith("raster-" + (index + 1)),
                ),
            i,
          ),
          "No running sample animation: " + title,
        );
        await q(".sample-row button").filter({ hasText: "动效 CSS" }).click();
        assert.match(await text(".study>pre"), /@keyframes/);
      }
    }
    await rows.nth(34).click();
    await click(".study .see");
    await q(".sheet").waitFor();
    await p.keyboard.press("Escape");
    await wait(560);
    log("57 study entries and 53 motion samples OK");
    await q("input[type=file]").setInputFiles({
      name: "sample.md",
      mimeType: "text/markdown",
      buffer: Buffer.from(
        "# 导入测试\n\n**正常**\n\n<script>bad()</script>\n\n![远程](https://example.org/never.jpg)",
      ),
    });
    await wait(400);
    assert.equal(await text(".paper h1"), "导入测试");
    assert.equal(await q(".paper script,.paper img").count(), 0);
    await q("textarea").fill("# 修改标题\n\n- [ ] 新项目");
    assert.equal(await text(".paper h1"), "修改标题");
    await click(".task button");
    assert.match(await q("textarea").inputValue(), /\[x\]/);
    const result = p.waitForEvent("download");
    await p.getByText("下载 .md", { exact: true }).click();
    const dl = await result;
    assert.equal(
      fs.readFileSync(await dl.path(), "utf8"),
      await q("textarea").inputValue(),
    );
    await p.getByText("撤回替换", { exact: true }).click();
    await mode("阅读");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.evaluate(() => {
      localStorage.setItem("raster-motion-theme", "dark");
    });
    await p.reload();
    await wait(650);
    for (let name of ["阅读", "拆解", "源码"]) {
      await mode(name);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name,
      );
    }
    assert.equal(await q("html").getAttribute("data-theme"), "dark");
    const original = fs.readFileSync("public/topics/white-space.md", "utf8");
    const first =
      original.slice(0, original.indexOf("拖动下面的刻度，")) +
      original.slice(original.indexOf("### 从一扇窗开始"));
    const checked = first.replace("[ ] 放大字号", "[x] 放大字号");
    for (const [draft, upgrade] of [
      [checked, true],
      [first + "\n我的批注草稿", false],
    ]) {
      await p.evaluate(
        (text) =>
          localStorage.setItem("raster-essay-1", JSON.stringify({ text })),
        draft,
      );
      await p.reload();
      await wait(560);
      await mode("源码");
      assert.equal(
        await q("textarea").inputValue(),
        upgrade ? original.replace("[ ] 放大字号", "[x] 放大字号") : draft,
      );
    }
    log("old example upgraded, checklist and custom draft preserved");
    log("import, live preview, export, mobile dark OK");
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    console.log("remaining", fs.existsSync(dir));
  }
})();
