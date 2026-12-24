const { chromium } = require("playwright-core"),
  verifyProfile = require("./test-profile.cjs"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verifyProfile();
    let p = await b.newPage({ viewport: { width: 1440, height: 1620 } });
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
      localStorage.setItem(
        "raster-bookmarks-v1",
        JSON.stringify(["chat-dock", "photo-curtain"]),
      ),
    );
    await p.goto(base);
    await wait(550);
    const items = async () =>
      q(".collection article").evaluateAll((as) =>
        as.map((a) => a.id.slice(5)),
      );
    const edition = await items();
    assert.equal(edition.length, 60);
    assert.equal(await q(".topic-strip a").count(), 6);
    // A newly selected field must not pull in the full archive on first paint.
    const catalog = require("../src/lib/motion-registry/fields.json");
    const fieldKeys = (file) => {
      const path = require("node:path").join(
        __dirname,
        "../src/components/demos/fields",
        file,
      );
      const source = fs.readFileSync(path, "utf8");
      return [...source.matchAll(/^\s*"([\w-]+)": F_/gm)]
        .map((m) => m[1])
        .sort();
    };
    const slugs = catalog.map((item) => item.slug);
    assert.deepEqual(
      fieldKeys("gallery.ts"),
      slugs.filter((k) => edition.includes(k)).sort(),
    );
    assert.deepEqual(
      fieldKeys("archive.ts"),
      slugs.filter((k) => !edition.includes(k)).sort(),
    );
    assert.equal(new Set(edition).size, 60);
    assert.deepEqual(edition.slice(0, 6), [
      "swiss-red-rail",
      "simple-select",
      "vinyl-sleeve",
      "undo-stack",
      "photo-fan",
      "book-hinge",
    ]);
    assert(
      edition.includes("tool-cluster") && !edition.includes("approval-flow"),
    );
    const groups = [];
    for (const [name, count] of [
      ["通用组件", 26],
      ["交互模式", 25],
      ["实验交互", 9],
    ]) {
      await p.getByRole("tab", { name, exact: true }).click();
      await wait(430);
      const ids = await items();
      assert.equal(ids.length, count);
      groups.push(...ids);
    }
    assert.deepEqual(groups.sort(), [...edition].sort());
    await p.getByRole("tab", { name: "精选", exact: true }).click();
    await wait(450);
    const saved = q(".discovery button").filter({ hasText: "收藏" });
    await saved.click();
    await wait(430);
    assert.deepEqual((await items()).sort(), ["chat-dock", "photo-curtain"]);
    await saved.click();
    for (const [term, slug] of [
      ["同位擦看", "photo-curtain"],
      ["聊天", "answer-follow"],
      ["重名", "name-conflict"],
    ]) {
      await q(".find-pattern input").fill(term);
      await wait(450);
      assert((await items()).includes(slug));
    }
    await click("#show-name-conflict .stage-content button");
    await q("#show-name-conflict .stage-content button").last().click();
    assert.equal(
      await q("#show-name-conflict .stage-content button").innerText(),
      "还原",
    );
    await click("#show-name-conflict .stage-content button");
    await click("#show-name-conflict .stage-content button");
    assert.match(await q("#show-name-conflict").innerText(), /Coast \(2\)/);
    await q(".find-pattern input").fill("智能滚动");
    await wait(480);
    const f = q("#show-answer-follow .stage-content");
    for (const m of ["文章", "聊天", "日志"]) {
      await f.getByText(m, { exact: true }).click();
      await f.getByText(/回看开头/).click();
      await f.getByText(/追加一条/).click();
      await wait(350);
      assert.equal(
        await f.locator("[role=region]").evaluate((e) => e.scrollTop),
        0,
      );
      await f.getByText(/1 条新内容/).click();
      assert(
        await f
          .locator("[role=region]")
          .evaluate((e) => e.scrollHeight - e.clientHeight - e.scrollTop < 2),
      );
    }
    await click("#show-answer-follow .caption");
    await q(".delivery-nav [role=tab]").first().click();
    await q(".sheet .delivery button[aria-expanded]").first().click();
    await p.waitForFunction(() =>
      document.querySelector("#output")?.textContent.includes("Scroll"),
    );
    await p.keyboard.press("Escape");
    await p.goto(base + "/#show-approval-flow");
    await p.waitForURL("**/collection#show-approval-flow");
    await q("#show-approval-flow").waitFor({ state: "attached" });
    const complete = await items();
    assert.equal(new Set(complete).size, 209);
    assert(edition.every((id) => complete.includes(id)));
    await p.goto(base + "/#show-chat-dock");
    await p.waitForURL("**/collection#show-chat-dock");
    await wait(550);
    assert.equal((await items()).length, 209);
    assert(
      await q("#show-chat-dock").evaluate(
        (e) =>
          e.getBoundingClientRect().top < innerHeight &&
          e.getBoundingClientRect().bottom > 0,
      ),
    );
    await p.goto(base + "/lab");
    await wait(480);
    await p.getByRole("button", { name: "存档", exact: true }).click();
    assert.equal(await q(".inventory li").count(), 149);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(base);
    await wait(560);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.equal((await items()).length, 60);
    assert.deepEqual(err, []);
    console.log(
      "60 gallery, 3 sections, archive, old bookmarks, search, conflict and smart scrolling OK",
    );
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
