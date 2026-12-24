// Run against the app or the unzipped independent reader.
const { chromium } = require("playwright-core");
const { execSync } = require("node:child_process"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
(async () => {
  const prev = execSync("ps ax -o command", { encoding: "utf8" });
  const browser = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    if (process.platform === "darwin") {
      const line = execSync("ps ax -o command", { encoding: "utf8" })
        .split("\n")
        .find(
          (l) =>
            !prev.includes(l) &&
            l.startsWith(
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --",
            ) &&
            l.includes("--remote-debugging-pipe"),
        );
      dir = line.match(/--user-data-dir=(\S+)/)[1];
      assert(
        [
          "--use-mock-keychain",
          "--no-first-run",
          "--no-default-browser-check",
        ].every((flag) => line.includes(flag)),
      );
      console.log(dir, "temporary profile");
    }
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 150));
    });
    const base =
      process.env.ARTICLE_URL || "http://127.0.0.1:4527/topics/markdown";
    const q = (s) => p.locator(s),
      wait = (n) => p.waitForTimeout(n);
    const screen = async (n) => {
      if (process.env.PROOFS)
        await p.screenshot({
          path: process.env.PROOFS + "/" + n + ".jpg",
          quality: 94,
        });
    };
    const study = async (n) => {
      await q(".reader-nav>button")
        .nth(n - 1)
        .click();
      await q(".reader-nav>button[aria-current=true]").waitFor();
    };
    const seek = async (fraction) => {
      const b = await q(".scrub").boundingBox();
      await p.mouse.move(b.x + 8, b.y + 18);
      await p.mouse.down();
      await p.mouse.move(b.x + b.width * fraction, b.y + 18, { steps: 5 });
      await p.mouse.up();
      await wait(95);
    };
    const overflow = async () =>
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    await p.goto(base);
    await wait(1520);
    await screen("cover");
    const art = q(".type-press");
    const plate = () =>
      art.evaluate(
        (el) => getComputedStyle(el.querySelector("g>g:last-child")).transform,
      );
    const initial = await plate();
    await art.press("Enter");
    await wait(900);
    assert.notEqual(await plate(), initial);
    await q(".cover-copy a").click();
    await q(".scrub").waitFor();
    await seek(0.32);
    const time = () => q(".scrub").getAttribute("aria-valuenow");
    const paused = await time();
    assert(Math.abs(Number(paused) - 378) < 6);
    await wait(290);
    assert.equal(await time(), paused);
    const shadow = () =>
      q(".example h1").evaluate((e) => getComputedStyle(e).textShadow);
    const mid = await shadow();
    await screen("registration");
    await q(".scrub").press("End");
    await wait(80);
    assert.notEqual(await shadow(), mid);
    await q(".scrub").press("Home");
    assert.equal(await time(), "0");
    await q(".scrub").press("ArrowRight");
    assert(Number(await time()) > 0);
    await q(".transport button").filter({ hasText: "慢放" }).click();
    await q(".run-stop").click();
    await wait(230);
    assert(Number(await time()) < 185 && Number(await time()) > 35);
    await q(".run-stop").click();
    await q(".compare").click();
    assert(await q(".paper").isVisible());
    await q(".compare").click();
    assert(await q(".paper").isHidden());
    await study(43);
    await wait(1250);
    assert.equal(
      await q(".example .author-note button").getAttribute("aria-expanded"),
      "true",
    );
    await screen("margin");
    await q(".example .author-note button").press("Enter");
    assert.equal(
      await q(".example .author-note button").getAttribute("aria-expanded"),
      "false",
    );
    await study(47);
    await seek(0.39);
    await screen("line");
    await q(".back-to-pass").click();
    await wait(90);
    assert((await q(".paper [data-reprise]").count()) === 1);
    assert(
      await q(".paper .marked-code").evaluate(
        (el) =>
          el.getBoundingClientRect().top < 150 &&
          el.getBoundingClientRect().bottom > 70,
      ),
    );
    await q(".paper mark").first().hover();
    await q(".study-lens").click();
    assert.equal(await q(".study h3").innerText(), "高亮");
    console.log(
      "Press, seeking, keyboard, slow playback, compare, margin note and in-text navigation OK",
    );
    await study(32);
    await q(".trial-tools button").nth(1).click();
    await wait(700);
    assert.equal(await q(".trial-tools [aria-current]").innerText(), "页边");
    await study(33);
    await q(".trial-stack").press("End");
    await wait(750);
    assert.equal(
      await q(".trial-progress").getAttribute("aria-valuenow"),
      "100",
    );
    await study(34);
    await q(".trial-tools input").fill("校样");
    await q(".trial-tools input").press("Enter");
    assert.equal(await q(".trial-tools [role=status]").innerText(), "2 / 2");
    await screen("find");
    await q(".trial-tools input").fill("没有这个词");
    assert(await q(".trial-tools button").first().isDisabled());
    await study(35);
    await q(".trial-tools button").first().click();
    await q(".trial-tools button").nth(1).click();
    assert.equal(await q(".trial-line mark").count(), 1);
    await q(".trial-tools button").nth(2).click();
    assert.equal(await q(".trial-line mark").count(), 0);
    console.log(
      "Four live reading exercises, including search empty state and disabled control OK",
    );
    let count = 0;
    for (let i = 1; i <= 57; i++) {
      if (i >= 32 && i <= 35) continue;
      await study(i);
      await q(".scrub").press("Home");
      await q(".scrub").press("Shift+ArrowRight");
      const timing = await q(".example").evaluate((el) =>
        el
          .getAnimations({ subtree: true })
          .filter((a) => a.animationName?.startsWith("raster-"))
          .map((a) => [a.playState, a.currentTime]),
      );
      assert(
        timing.length > 0 &&
          timing.every(
            ([state, t]) =>
              state === "paused" && t > 0 && Math.abs(t - timing[0][1]) < 2,
          ),
        "Check motion " + i + " " + JSON.stringify(timing),
      );
      await overflow();
      count++;
    }
    assert.equal(count, 53);
    console.log("All 53 studies respond to timeline controls");
    for (const w of [820, 390, 320]) {
      await p.setViewportSize({ width: w, height: 844 });
      await p.goto(base + "?width=" + w + "#study-43");
      await q(".scrub").waitFor();
      await wait(1150);
      await overflow();
      await seek(0.4);
      await overflow();
      if (w === 390) await screen("mobile");
      await q(".back-to-pass").click();
      await wait(160);
      await overflow();
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(base + "?motion=off#study-1");
    await q(".transport-note").waitFor();
    assert(await q(".scrub").isHidden());
    assert.deepEqual(errors, []);
    console.log("Narrow layouts and reduced motion OK");
  } finally {
    await browser.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
