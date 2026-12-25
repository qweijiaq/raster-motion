const { chromium } = require("playwright-core"),
  verify = require("./test-profile.cjs"),
  fs = require("fs"),
  assert = require("node:assert/strict");
const url = "http://127.0.0.1:" + (process.env.PORT || 4527);
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verify();
    const p = await b.newPage();
    p.setDefaultTimeout(10000);
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      localStorage.setItem("raster-motion-lang", "zh");
    });
    await p.goto(url + "/topics");
    const list = await p
      .locator('a[href^="/topics/"]')
      .evaluateAll((els) =>
        Array.from(new Set(els.map((el) => el.pathname.split("/")[2]))),
      );
    console.log(list);
    assert.equal(list.length, 10);
    for (const width of [1280, 375]) {
      await p.setViewportSize({ width, height: 860 });
      for (const k of list) {
        assert.equal((await p.goto(url + "/topics/" + k)).status(), 200);
        await p.waitForTimeout(320);
        const tabs = p
          .getByRole("tablist", { name: "专题视图" })
          .getByRole("tab");
        const chapters = p.locator('nav[class$="-chapters"] button'),
          n = await chapters.count();
        if (n) {
          await chapters.last().click();
          await p.waitForTimeout(110);
          await chapters.first().click();
        }
        const overflow = () =>
          p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        const offsets = [await overflow()];
        for (const i of [1, 2, 0]) {
          let t = tabs.nth(i);
          await t.click();
          await p.waitForTimeout(180);
          assert.equal(await t.getAttribute("aria-selected"), "true");
          offsets.push(await overflow());
          if (i === 2) {
            const a = p
              .locator('a[href="/kits/' + k + '.zip"]:visible')
              .first();
            const [d] = await Promise.all([
              p.waitForEvent("download"),
              a.click(),
            ]);
            assert.equal(d.suggestedFilename(), k + ".zip");
            assert(
              fs
                .readFileSync(await d.path())
                .equals(
                  fs.readFileSync(process.cwd() + "/public/kits/" + k + ".zip"),
                ),
            );
          }
        }
        assert(
          offsets.every((x) => x <= 1),
          k + " overflow at " + width + "px " + offsets,
        );
        console.log(width, k, "views and download OK");
      }
    }
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
