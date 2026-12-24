const { chromium } = require("playwright-core"),
  { execSync } = require("child_process"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    if (process.platform === "darwin") {
      let line = execSync("ps ax -o command", { encoding: "utf8" })
        .split("\n")
        .find(
          (l) =>
            l.startsWith(
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --",
            ) && l.includes("--remote-debugging-pipe"),
        );
      dir = line.match(/--user-data-dir=(\S+)/)[1];
      console.log(dir, line.includes("--use-mock-keychain"));
      assert(line.includes("--use-mock-keychain"));
    }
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
    await p.goto(base + "/collection");
    await wait(600);
    assert.equal(await q(".collection article").count(), 209);
    await click('[aria-label="4 列"]');
    await p.getByRole("tab", { name: "常用组件", exact: true }).click();
    await wait(650);
    assert.equal(await q(".collection article").count(), 12);
    let names = [
      "breadcrumb",
      "confirm-dialog",
      "side-drawer",
      "simple-select",
      "radio-group",
      "check-group",
      "binary-switch",
      "faq-panel",
      "page-nav",
      "standard-tabs",
      "help-tip",
      "undo-toast",
    ];
    const field = (i) => q("#show-" + names[i] + " .stage-content .rm-field"),
      btn = (i, j = 0) => field(i).locator("button").nth(j),
      tap = (i, j) => btn(i, j).click(),
      state = async (i, n) =>
        assert.equal(await field(i).getAttribute("data-state"), String(n)),
      press = (s) => p.keyboard.press(s);
    await p.mouse.move(1, 1);
    if (process.env.PREVIEW)
      await p.screenshot({
        path: process.env.PREVIEW + "/Essentials.jpg",
        quality: 95,
      });
    await tap(0, 1);
    await state(0, 1);
    await tap(0, 1);
    await state(0, 2);
    await tap(1);
    await press("Tab");
    assert(await btn(1, 2).evaluate((e) => e === document.activeElement));
    await press("Escape");
    assert(await btn(1).evaluate((e) => e === document.activeElement));
    await tap(1);
    await tap(1, 2);
    await state(1, 1);
    await tap(1);
    await state(1, 0);
    await tap(2);
    await tap(2, 3);
    await state(2, 2);
    await tap(3);
    await press("ArrowUp");
    await press("Enter");
    await state(3, 2);
    assert(await btn(3, 4).isDisabled());
    await tap(4, 1);
    await press("ArrowDown");
    await state(4, 2);
    await tap(5, 2);
    assert.equal(await btn(5).getAttribute("aria-checked"), "mixed");
    await tap(5);
    await state(5, 7);
    await tap(6);
    await state(6, 1);
    await tap(7, 1);
    await tap(7, 2);
    await state(7, 3);
    assert(await btn(8).isDisabled());
    await tap(8, 5);
    assert(await btn(8, 6).isDisabled());
    await tap(9, 1);
    await press("End");
    await state(9, 2);
    await btn(10).hover();
    await wait(280);
    await state(10, 1);
    await p.mouse.move(2, 2);
    await state(10, 0);
    await tap(11);
    await tap(11, 1);
    await state(11, 0);
    await tap(1);
    await tap(3);
    await wait(550);
    if (process.env.PREVIEW)
      await p.screenshot({
        path: process.env.PREVIEW + "/Essentials-open.jpg",
        quality: 95,
      });
    await press("Escape");
    await tap(1, 1);
    for (const i of [1, 3]) {
      await click("#show-" + names[i] + " .caption");
      await wait(550);
      await click(".sheet .stage .rm-field button");
      await press("Escape");
      await wait(460);
      assert(await q(".sheet").isVisible());
      await press("Escape");
      await wait(460);
      assert.equal(await q(".sheet").count(), 0);
    }
    console.log("12 manual OK");
    await p.mouse.move(1, 1);
    await p.evaluate(() =>
      document
        .querySelectorAll(".collection .guide-button")
        .forEach((b) => b.click()),
    );
    await wait(350);
    assert.equal(await q(".guide-preview").count(), 12);
    await p.waitForFunction(
      () => !document.querySelector(".guide-preview"),
      null,
      { timeout: 18000 },
    );
    await click("[aria-label=深色模式]");
    await p.setViewportSize({ width: 390, height: 844 });
    await wait(700);
    for (let i = 0; i < 12; i++) {
      await field(i).scrollIntoViewIfNeeded();
      await wait(80);
      assert(
        await field(i).evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
        names[i],
      );
    }
    await tap(3);
    await wait(380);
    const rect = await field(3).boundingBox();
    const list = await field(3).locator("[role=listbox]").boundingBox();
    assert(
      list.x >= rect.x &&
        list.x + list.width <= rect.x + rect.width &&
        list.y + list.height <= rect.y + rect.height,
    );
    await tap(3, 2);
    await state(3, 1);
    await wait(350);
    assert(await field(3).evaluate((e) => e.scrollWidth <= e.clientWidth + 1));
    await tap(2);
    await wait(410);
    await press("Escape");
    await wait(400);
    assert(await field(2).evaluate((e) => e.scrollWidth <= e.clientWidth + 1));
    console.log("mobile dark OK", err);
    assert(!err.length);
  } finally {
    await b.close();
    console.log("remaining", dir && fs.existsSync(dir));
  }
})();
