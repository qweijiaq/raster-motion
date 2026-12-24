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
    let p = await b.newPage({ viewport: { width: 1280, height: 920 } });
    p.setDefaultTimeout(10000);
    const base =
      (process.env.RASTER_URL ||
        "http://127.0.0.1:" + (process.env.PORT || 4527)) + "/topics";
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 180));
    });
    assert(line.includes("--use-mock-keychain"));
    const shot = async (name) => {
      if (process.env.MOTION_SHOTS)
        await p.screenshot({
          path: process.env.MOTION_SHOTS + "/" + name + ".jpg",
          quality: 90,
        });
    };
    const home = base.replace("/topics", "");
    await p.goto(home);
    await q(".guide-preview").first().waitFor();
    const playing = () =>
      q(".guide-preview").evaluateAll((es) =>
        es.map((e) => e.closest(".stage").dataset.case),
      );
    const first = (await playing())[0];
    assert.equal((await playing()).length, 1);
    await wait(650);
    await shot("home");
    await p.waitForFunction(
      (s) =>
        [...document.querySelectorAll(".guide-preview")].some(
          (el) => el.closest(".stage").dataset.case !== s,
        ),
      first,
      { timeout: 14500 },
    );
    assert.equal((await playing()).length, 1);
    console.log("first and second:", first, await playing());
    await q(".guide-preview").first().hover({ force: true });
    await wait(160);
    assert.equal((await playing()).length, 0);
    await click(".tour-switch");
    await p.reload();
    await wait(1050);
    assert.equal((await playing()).length, 0);
    await click(".tour-switch");
    await wait(150);
    for (const name of ["photography", "music", "data", "forms"]) {
      await p.goto(base + "/" + name);
      await q(".study-entry").first().waitFor();
      assert.equal(await q(".score").count(), 0);
      await q(".study-entry").first().click();
      const btn = q(".score button"),
        slider = q(".score [role=slider]");
      await q('.score [aria-label="暂停动效"]').waitFor();
      await wait(390);
      await btn.click();
      const position = async () =>
        Number(await slider.getAttribute("aria-valuenow"));
      let t = await position();
      assert(t > 0 && t < 2100);
      await wait(160);
      assert.equal(await position(), t);
      const read = () =>
        q(".lesson-demo>section").evaluate((el) =>
          el
            .getAnimations({ subtree: true })
            .filter(
              (a) =>
                a.playState === "paused" && a.constructor.name === "Animation",
            )
            .map((a) => a.currentTime),
        );
      await slider.press("Home");
      await slider.press("ArrowRight");
      const tracks = await read();
      assert(tracks.length >= 2 && tracks.every((x) => x === 50));
      await slider.press("End");
      assert.equal((await read()).length, 0);
      await btn.click();
      await wait(1040);
      await shot(name);
      await q(".lesson-demo>section").click({ position: { x: 3, y: 3 } });
      assert.equal((await read()).length, 0);
      assert.equal(await position(), 2100);
      console.log(name, "tracks", tracks.length);
    }
    await p.goto(base + "/anatomy#study-6");
    await q(".lesson-demo .cascade").first().waitFor();
    await wait(760);
    await shot("anatomy");
    await q('.lesson-demo [aria-label="时间轴"]').press("Home");
    assert.equal(
      await q(".lesson-demo .cascade i")
        .first()
        .evaluate((e) => e.style.opacity),
      "0",
    );
    await q('.lesson-demo [aria-label="时间轴"]').press("End");
    assert.equal(
      await q(".lesson-demo .cascade i")
        .last()
        .evaluate((e) => e.style.opacity),
      "1",
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(base + "/forms");
    await wait(600);
    assert.equal(await q(".score").count(), 0);
    await p.goto(home);
    await wait(1230);
    assert.equal((await playing()).length, 0);
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    console.log("remaining", fs.existsSync(dir));
  }
})();
