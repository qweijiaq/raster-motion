const { chromium } = require("playwright-core"),
  verifyTemporaryProfile = require("./test-profile.cjs"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verifyTemporaryProfile();
    let p = await b.newPage({ viewport: { width: 1440, height: 3650 } });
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
    await wait(650);
    await click('[aria-label="4 列"]');
    await wait(650);
    await p.mouse.move(1, 1);
    await p.evaluate(() => {
      window.stats = {};
      for (const a of document.querySelectorAll(".collection article")) {
        const data = (window.stats[a.id] = { events: 0, anim: 0, steps: 0 });
        for (const kind of [
          "click",
          "pointermove",
          "pointerover",
          "scroll",
          "animationstart",
          "transitionrun",
        ])
          a.addEventListener(
            kind,
            (e) => {
              if (!e.target.closest?.(".guide-preview")) return;
              if (["animationstart", "transitionrun"].includes(kind))
                data.anim++;
              else data.events++;
            },
            true,
          );
        new MutationObserver((ms) => {
          for (let m of ms) if (m.target.matches(".guide-cursor")) data.steps++;
        }).observe(a, {
          attributes: true,
          attributeFilter: ["style"],
          subtree: true,
        });
      }
    });
    for (let i = 0; i < 209; i += 32) {
      await p.evaluate((i) => {
        const items = [
          ...document.querySelectorAll(".collection article"),
        ].slice(i, i + 32);
        items[0].scrollIntoView({ block: "start", behavior: "instant" });
      }, i);
      await wait(400);
      await p.evaluate(
        (i) =>
          [...document.querySelectorAll(".collection .guide-button")]
            .slice(i, i + 32)
            .forEach((b) => b.click()),
        i,
      );
      await wait(400);
      console.log(i, await q(".guide-preview").count());
      await p.waitForFunction(
        () => !document.querySelector(".guide-preview"),
        null,
        { timeout: 24000 },
      );
    }
    const data = await p.evaluate(() => window.stats);
    fs.writeFileSync(
      process.argv[2] || "tour-check.json",
      JSON.stringify(data),
    );
    console.log(
      Object.keys(data).length,
      Object.entries(data).filter(([k, v]) => v.steps < 10 || !v.events),
      err,
    );
    assert.equal(Object.keys(data).length, 209);
    assert(Object.values(data).every((v) => v.steps >= 10 && v.events));
    assert(!err.length);
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
