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
    p.setDefaultTimeout(10000);
    const base = "http://127.0.0.1:" + (process.env.PORT || 4527) + "/topics";
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);
    assert(line.includes("--use-mock-keychain"));
    const btn = (name) => p.getByRole("button", { name, exact: true });
    const radio = (name) => p.getByRole("radio", { name, exact: true }).click();
    const tab = async (name) => {
      await p.getByRole("tab", { name, exact: true }).click();
      await wait(250);
    };
    const goto = async (name) => {
      await p.goto(base + "/" + name);
      await p.waitForSelector(".live-edition");
      await wait(470);
    };
    const press = (key) => p.keyboard.press(key);
    await p.goto(base.replace("/topics", "/"));
    await wait(420);
    assert.equal(await q(".collection article").count(), 108);
    await click('a[href="/topics"]');
    await p.waitForSelector(".issue-grid");
    assert.equal(await q(".issue-grid a").count(), 6);
    for (let name of ["photography", "music", "anatomy", "data", "forms"]) {
      await goto(name);
      await tab("拆解");
      const topics = q(".issue-study>div:first-child button");
      const count = await topics.count();
      assert(count >= 5);
      for (let i = 0; i < count; i++) {
        await topics.nth(i).click();
        assert.equal(await topics.nth(i).getAttribute("aria-pressed"), "true");
        const live = q(".lesson-demo");
        assert.equal(await live.getAttribute("data-case"), name + "-" + i);
        assert(await live.isVisible());
        await click(".issue-study header [aria-expanded]");
        const snippet = await q(".issue-study pre").textContent();
        if (name === "anatomy" && i === 3)
          assert.match(
            snippet,
            /^<div className="toggle-run">[\s\S]*translateX[\s\S]*<\/div>$/,
          );
        else assert(snippet.length > 100 && snippet.length < 4000);
        await click(".issue-study header [aria-expanded]");
        if (name === "photography" && i === 4) {
          const frame = live.locator(".navigator span");
          const x = await frame.evaluate((el) => el.style.left);
          await live.locator(".print-view").press("ArrowRight");
          assert.notEqual(await frame.evaluate((el) => el.style.left), x);
        }
        if (name === "music" && i === 1) {
          await live.locator(".audio-bars").hover();
          await live.locator(".sound-strip output").waitFor();
        }
        if (name === "anatomy" && i === 1) {
          assert.equal(await live.locator(".ghost").count(), 33);
          await btn("隐藏轨迹").click();
          assert.equal(await live.locator(".ghost").count(), 0);
        }
        if (name === "data" && i === 2) {
          const delta = live.locator(".reading-delta");
          const before = await delta.innerText();
          await live.locator(".year button").nth(1).click();
          assert.notEqual(await delta.innerText(), before);
        }
        if (name === "forms" && i === 4) {
          await btn("修改场次").click();
          await live.locator(".days button").nth(2).click();
          await btn("返回核对 →").click();
          assert(
            (await live.locator("dl").innerText()).includes("lin@example.org"),
          );
        }
      }
      await tab("源码");
      const files = q(".source-desk button:not(.issue-copy)");
      assert((await files.count()) >= 5);
      for (let i = 0; i < (await files.count()); i++) {
        await files.nth(i).click();
        assert((await q(".source-desk pre").textContent()).length > 100);
      }
      await tab("体验");
      console.log(name, count, "studies and source OK");
    }
    await goto("photography");
    await btn("☆ 选片").click();
    await btn("下一张").click();
    await btn("☆ 选片").click();
    await btn("已选 2").click();
    assert.equal(await q(".film button").count(), 2);
    await radio("黑白对比");
    await q(".print-view").press("ArrowRight");
    assert.equal(await q(".print-view").getAttribute("aria-valuenow"), "55");
    await btn("放映 ↗").click();
    await press("ArrowLeft");
    await press("Escape");
    await q(".viewer").waitFor({ state: "detached" });
    await radio("网格");
    assert.equal(await q(".contact>div").count(), 2);
    await q("input[type=file]").setInputFiles("public/plates/lake.jpg");
    await q(".print-view h2").waitFor();
    assert.equal(await q(".print-view h2").innerText(), "lake.jpg");
    console.log("selection, comparison, viewer, photo upload OK");
    await goto("music");
    await q(".audio-bars").waitFor();
    await btn("播放").click();
    await p.waitForFunction(
      () => document.querySelector("audio").currentTime > 0.15,
    );
    await btn("迷你播放 ↘").click();
    await p.getByLabel("下移 河岸的早晨").click();
    assert(
      await q("audio").evaluate(
        (a) => !a.paused && a.src.endsWith("dawn-zh.mp3"),
      ),
    );
    await btn("展开 ↗").click();
    await btn("暂停").click();
    await q('[aria-label="播放进度"]').press("ArrowRight");
    await btn("静音").click();
    assert(await q("audio").evaluate((a) => a.muted));
    await btn("恢复").click();
    await btn("下一首").click();
    await btn("播放").click();
    await p.waitForFunction(
      () => document.querySelector("audio").currentTime > 0.1,
    );
    await q("input[type=file]").setInputFiles("public/plates/dawn-zh.mp3");
    await wait(420);
    await btn("播放").click();
    await p.waitForFunction(
      () => document.querySelector("audio").currentTime > 0.15,
    );
    assert(await q("audio").evaluate((a) => a.src.startsWith("blob:")));
    await btn("暂停").click();
    console.log(
      "player, real elapsed time, imported recording, reorder, mini, mute OK",
    );
    await goto("anatomy");
    await radio("弹窗");
    await radio("0.25×");
    await btn("播放").click();
    await wait(340);
    await btn("暂停").click();
    const position = async () =>
      Number(await q('[aria-label="时间轴"]').getAttribute("aria-valuenow"));
    const t = await position();
    assert(t > 0.38);
    await btn("倒放").click();
    await wait(270);
    await btn("暂停").click();
    assert((await position()) < t);
    await radio("开关");
    await btn("下一帧").click();
    assert((await position()) > 0.36);
    await q(".issue-track").press("End");
    assert(await btn("下一帧").isDisabled());
    console.log("slow motion, reverse, step and boundary OK");
    await goto("data");
    await radio("阅读页数");
    await radio("折线");
    await q(".year button").nth(3).click();
    for (let i = 0; i < 12; i++) {
      const col = q(".year button").nth(i);
      await col.click();
      const v = parseInt(await col.locator("em").textContent());
      const parts = await q(
        ".month-reading button.issue-row span:first-of-type",
      ).allTextContents();
      assert.equal(
        parts.reduce((n, s) => n + parseInt(s), 0),
        v,
      );
    }
    console.log("12 monthly totals OK");
    await goto("forms");
    assert(await btn("减少人数").isDisabled());
    assert(await q(".ticket-phase [role=radio]").nth(1).isDisabled());
    await btn("增加人数").click();
    await radio("16:00");
    assert(await btn("增加人数").isDisabled());
    await btn("下一步 →").click();
    await btn("下一步 →").click();
    assert(
      await q(".booking input")
        .first()
        .evaluate((e) => e === document.activeElement),
    );
    await q(".booking input").first().fill("测试");
    await q(".booking input").last().fill("test@example.org");
    await btn("下一步 →").click();
    await btn("← 上一步").click();
    assert.equal(await q(".booking input").first().inputValue(), "测试");
    await btn("下一步 →").click();
    await btn("生成样票").click();
    const download = p.waitForEvent("download");
    await btn("保存样票 SVG ↓").click();
    const result = await download;
    const svg = fs.readFileSync(await result.path(), "utf8");
    assert(svg.includes("16:00") && !svg.includes("@") && svg.includes("¥ 80"));
    await btn("重新体验").click();
    await q(".days").waitFor();
    console.log("capacity, validation, form back, export and reset OK");
    await p.addInitScript(() =>
      localStorage.setItem("raster-motion-theme", "dark"),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [390, 320, 820]) {
      await p.setViewportSize({ width, height: 844 });
      for (let name of ["photography", "music", "anatomy", "data", "forms"]) {
        await goto(name);
        for (let m of ["体验", "拆解", "源码"]) {
          if (m !== "体验") await tab(m);
          const overflow = await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          );
          assert(
            overflow <= 1,
            name + " " + m + " overflow " + overflow + " at " + width,
          );
        }
      }
      console.log("dark", width, "OK");
    }
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    console.log("remaining", fs.existsSync(dir));
  }
})();
