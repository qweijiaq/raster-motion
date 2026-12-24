const { chromium } = require("playwright-core"),
  { execSync } = require("child_process"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    if (process.platform === "darwin") {
      const line = execSync("ps ax -o command", { encoding: "utf8" })
        .split("\n")
        .find(
          (l) =>
            l.startsWith(
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --",
            ) && l.includes("--remote-debugging-pipe"),
        );
      assert(line?.includes("--use-mock-keychain"));
      dir = line.match(/--user-data-dir=(\S+)/)[1];
      console.log("Chrome mock keychain, temporary profile", dir);
    }
    let p = await b.newPage({ viewport: { width: 1440, height: 1940 } });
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
    await click('[aria-label="4 列"]');
    await wait(440);
    const names = [
      "canvas-sort",
      "photo-lens",
      "pair-glyph",
      "mini-listen",
      "region-zoom",
      "shelf-year",
      "wrap-word",
      "topic-shift",
      "brief-sort",
      "recall-gaps",
      "review-return",
      "suggest-join",
    ];
    const field = (i) => q("#show-" + names[i] + " .stage .rm-field"),
      btn = (i, j = 0) => field(i).locator("button").nth(j),
      tap = async (i, j = 0) => btn(i, j).click(),
      read = (i) => field(i).innerText(),
      pos = (el) => el.boundingBox();
    assert.equal(await q(".collection article").count(), 209);
    const alignBatch = async () =>
      field(0).evaluate((el) =>
        window.scrollBy({
          top: el.getBoundingClientRect().top - 112,
          behavior: "instant",
        }),
      );
    await alignBatch();
    await wait(360);
    await tap(0, 2);
    let original = await pos(btn(0, 2));
    await tap(0, 5);
    await wait(565);
    assert.deepEqual(await pos(btn(0, 2)), original);
    await tap(0, 2);
    await tap(0, 6);
    await wait(535);
    assert.equal((await pos(btn(0))).y, (await pos(btn(0, 1))).y);
    let loupe = btn(1),
      r = await pos(loupe);
    await p.mouse.move(r.x + r.width * 0.78, r.y + 40);
    await p.mouse.down();
    await p.mouse.up();
    let locked = await read(1);
    assert.match(locked, /锁定/);
    await p.mouse.move(r.x + 30, r.y + 40);
    assert.equal(await read(1), locked);
    await loupe.press("ArrowLeft");
    assert.notEqual(await read(1), locked);
    await tap(2, 1);
    assert(await btn(2).isDisabled());
    await tap(2, 2);
    assert.match(await read(2), /0\/3/);
    await tap(2);
    await tap(2, 3);
    assert.match(await read(2), /1\/3/);
    await tap(2);
    await tap(2, 1);
    assert.match(await read(2), /2\/3/);
    await tap(2);
    const audio = field(3).locator("audio");
    await tap(3);
    await p
      .waitForFunction(
        () =>
          document.querySelector("#show-mini-listen audio")?.currentTime > 0.12,
        null,
        { timeout: 5000 },
      )
      .catch(async (e) => {
        console.log(
          await audio.evaluate((a) => [
            a.paused,
            a.readyState,
            a.error?.message,
            a.currentSrc,
            a.closest(".stage").getBoundingClientRect().top,
            document.hidden,
          ]),
        );
        throw e;
      });
    const stamp = await audio.evaluate((a) => a.currentTime);
    assert(stamp > 0);
    await tap(3, 1);
    await wait(550);
    assert((await audio.evaluate((a) => a.currentTime)) > stamp + 0.2);
    await tap(3, 1);
    await tap(3);
    assert(await audio.evaluate((a) => a.paused));
    let area = field(4).locator("[data-region]");
    r = await pos(area);
    async function drag(x, y, u, v) {
      await p.mouse.move(r.x + r.width * x, r.y + y * r.height);
      await p.mouse.down();
      await p.mouse.move(r.x + r.width * u, r.y + r.height * v, { steps: 10 });
      await p.mouse.up();
    }
    await drag(0.8, 0.8, 0.3, 0.3);
    assert.match(await read(4), /168 × 94/);
    await drag(0.6, 0.6, 0.6, 0.6);
    assert.match(await read(4), /168 × 94/);
    await tap(4);
    assert(await btn(4, 1).isDisabled());
    await tap(4);
    await tap(5, 2);
    assert.equal(await btn(5, 2).locator(":scope > span").count(), 7);
    await p.keyboard.press("Escape");
    assert.equal(await btn(5, 2).getAttribute("aria-expanded"), "false");
    await tap(6, 3);
    await tap(6, 1);
    await wait(350);
    assert((await btn(6, 1).locator("span").first().boundingBox()).width > 0);
    await tap(6, 3);
    await wait(360);
    assert.equal(
      (await btn(6, 1).locator("span").first().boundingBox()).width,
      0,
    );
    await tap(7, 2);
    await wait(420);
    assert((await pos(btn(7, 2))).y < (await pos(btn(7, 0))).y);
    assert.equal(await btn(7, 2).getAttribute("aria-disabled"), "true");
    await btn(8, 1).press("1");
    await p.keyboard.press("3");
    await p.keyboard.press("Backspace");
    assert.match(await read(8), /1 \/ 4/);
    await tap(9);
    await tap(9, 2);
    await tap(9, 3);
    assert.match(await read(9), /月球反射阳光/);
    assert.match(await read(9), /相对位置/);
    assert(await btn(10, 1).isDisabled());
    await tap(10);
    await tap(10);
    await tap(10, 1);
    assert.match(await read(10), /示例已导出/);
    await tap(11);
    await tap(11);
    assert.match(await read(11), /29 票/);
    await tap(11);
    await tap(11, 1);
    assert.match(await read(11), /28 票/);
    console.log("12 manual paths passed");
    await p.mouse.move(1, 1);
    await alignBatch();
    await wait(400);
    await p.evaluate((names) => {
      for (const n of names)
        document.querySelector("#show-" + n + " .guide-button").click();
    }, names);
    const seen = names.map(() => new Set());
    let silent = false;
    for (let i = 0; i < 49; i++) {
      const data = await p.evaluate(
        (names) =>
          names.map((n) => {
            const e = document.querySelector(
              "#show-" + n + " .guide-preview .rm-field",
            );
            if (!e) return null;
            const a = e.querySelector("audio");
            return (
              e.dataset.state +
              " " +
              e.innerText +
              (a && !a.paused && a.muted ? " silent" : "")
            );
          }),
        names,
      );
      data.forEach((v, k) => {
        if (v) {
          seen[k].add(v);
          if (v.includes("silent")) silent = true;
        }
      });
      await wait(220);
    }
    console.log(
      "tours",
      seen.map((a) => a.size),
      silent,
    );
    assert(silent && seen.every((a) => a.size >= 2));
    assert([...seen[2]].some((s) => s.includes("03 / 03")));
    assert(
      [...seen[4]].some(
        (s) => s.includes("124 × 122") || s.includes("124 × 123"),
      ),
    );
    await click("[aria-label=深色模式]");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const name of names) {
      await click("#show-" + name + " .caption");
      await q(".sheet").waitFor();
      await wait(100);
      assert.equal(
        await q(".sheet").evaluate((e) => e.scrollWidth - e.clientWidth),
        0,
      );
      await q(".sheet aside [role=tab]").nth(1).click();
      await q(".sheet aside button.w-full:enabled").waitFor();
      let code = await q(".sheet #output").textContent();
      assert(
        code.includes("export default function Field") &&
          !code.includes("/plates/"),
      );
      await p.keyboard.press("Escape");
      await q(".sheet").waitFor({ state: "hidden" });
    }
    assert.deepEqual(err, []);
    console.log("mobile dark detail + standalone code OK");
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
