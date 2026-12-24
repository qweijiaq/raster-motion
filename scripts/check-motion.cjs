const { chromium } = require("playwright-core"),
  verifyProfile = require("./test-profile.cjs"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verifyProfile();
    let p = await b.newPage({ viewport: { width: 1440, height: 1080 } });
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
    await p.goto(base);
    await wait(600);
    let book = "#show-book-hinge ";
    async function jump(sel, trigger) {
      const delta = await p.evaluate(
        async ([s, t]) => {
          let el = document.querySelector(s),
            a = el.getAnimations()[0];
          if (!a) return "absent";
          a.pause();
          a.currentTime = 48;
          const read = () => {
            let { x, y, width } = el.getBoundingClientRect();
            return [x, y, width];
          };
          let x = read();
          document.querySelector(t).click();
          await Promise.resolve();
          let y = read();
          return Math.max(...x.map((v, i) => Math.abs(v - y[i])));
        },
        [sel, trigger],
      );
      console.log(sel, delta);
      assert(delta <= 1);
      await wait(550);
    }
    await click(book + ".caption");
    await q(".sheet .stage").waitFor();
    await jump(".sheet .stage", ".sheet-close");
    await click('[aria-label="4 列"]');
    await jump(book.trim(), '[aria-label="3 列"]');
    await click(book + ".guide-button");
    await wait(400);
    // Use consecutive pointer moves. Locator auto-wait here can consume
    // the entire dwell interval on a busy host.
    const stage = q(book + ".stage");
    const box = await stage.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.mouse.move(1, 1);
    await wait(200);
    assert.equal(await q(book + ".guide-preview").count(), 1);
    await q(book + ".stage").hover();
    await wait(200);
    assert.equal(await q(book + ".guide-preview").count(), 0);
    await click(book + ".guide-button");
    await wait(250);
    const btn = q(book + ".guide-preview button").first(),
      rect = await btn.boundingBox();
    const before = await q(book + ".guide-preview .rm-field").getAttribute(
      "data-state",
    );
    await p.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await wait(180);
    assert.equal(await q(book + ".guide-preview").count(), 0);
    assert.notEqual(
      await q(book + ".stage-content .rm-field").getAttribute("data-state"),
      before,
    );
    for (const name of ["precision-dial", "resizable-rail"]) {
      await q("#show-" + name).scrollIntoViewIfNeeded();
      const slider = q("#show-" + name + " [role=slider]").first();
      await slider.waitFor();
      await slider.scrollIntoViewIfNeeded();
      const r = await slider.boundingBox(),
        prior = await slider.getAttribute("aria-valuenow");
      await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
      await p.mouse.down();
      await p.mouse.move(r.x + r.width / 2 + 36, r.y + r.height / 2, {
        steps: 5,
      });
      assert.notEqual(await slider.getAttribute("aria-valuenow"), prior);
      await p.mouse.up();
    }
    await p.evaluate(() => {
      let writes = 0;
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async () => {
            if (++writes > 2) throw Error("denied");
          },
        },
      });
    });
    await click(book + ".caption");
    const copy = q(".sheet .take-code");
    await copy.click();
    await wait(1050);
    await copy.click();
    await wait(1000);
    assert.match(await copy.innerText(), /已复制/);
    await wait(950);
    assert.doesNotMatch(await copy.innerText(), /已复制/);
    await copy.click();
    await q(".sheet [role=alert]").waitFor();
    const selection = await p.evaluate(() => window.getSelection()?.toString());
    assert.match(selection, /168/);
    assert.equal(await q(".sheet #output").textContent(), selection);
    console.log("repeated copy + denied clipboard selection OK");
    await p.goto(base + "/motion/simple-select?scene=stress");
    const tune = q('.detail [role="slider"]');
    const compare = q(".compare-trigger");
    await compare.waitFor();
    assert.equal(await tune.count(), 0);
    await compare.click();
    const original = await tune.getAttribute("aria-valuenow");
    await tune.press("End");
    assert.equal(await tune.getAttribute("aria-valuenow"), "960");
    await q(".detail .preview-toggle").click();
    assert.match(await q("#output").textContent(), /"duration":960/);
    assert.match(await q("#output").textContent(), /sceneId = "stress"/);
    await p.getByRole("button", { name: "重置", exact: true }).click();
    assert.equal(await tune.getAttribute("aria-valuenow"), original);
    await compare.click();
    assert.equal(await tune.count(), 0);
    console.log(
      "duration adjustment, matching scene, reset and default view OK",
    );
    assert.deepEqual(err, []);
    console.log("pass, dwell, immediate press, drag OK");
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
