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
    let p = await b.newPage({ viewport: { width: 1440, height: 1760 } });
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
    const names = [
      "loop-gallery",
      "port-match",
      "path-history",
      "asset-landing",
      "clone-graph",
      "priority-exit",
    ];
    const field = (i) => q("#show-" + names[i] + " .stage .rm-field"),
      btn = (i, j = 0) => field(i).locator("button").nth(j),
      tap = (i, j = 0) => btn(i, j).click(),
      read = (i) => field(i).innerText(),
      region = (i) => field(i).locator("[data-region]");
    assert.equal(await q(".collection article").count(), 209);
    await field(2).evaluate((el) =>
      window.scrollBy({
        top: el.getBoundingClientRect().top - 125,
        behavior: "instant",
      }),
    );
    await wait(380);
    const drag = async (i, a, b, x, y, stop = false) => {
      await region(i).scrollIntoViewIfNeeded();
      const r = await region(i).boundingBox();
      await p.mouse.move(r.x + a * r.width, r.y + b * r.height);
      await p.mouse.down();
      await p.mouse.move(r.x + x * r.width, r.y + y * r.height, { steps: 12 });
      if (!stop) await p.mouse.up();
    };
    await tap(0, 2);
    await wait(480);
    await p.keyboard.press("ArrowRight");
    assert.match(await read(0), /01 \/ 03/);
    await p.keyboard.press("ArrowLeft");
    assert.match(await read(0), /03 \/ 03/);
    await p.keyboard.press("Escape");
    await wait(490);
    assert(await btn(0, 2).evaluate((n) => n === document.activeElement));
    await tap(0, 3);
    await tap(0);
    assert.equal(await field(0).locator("button").count(), 2);
    await p.keyboard.press("Escape");
    await wait(430);
    await tap(0, 1);
    await drag(1, 0.15, 0.31, 0.86, 0.2);
    await wait(395);
    assert.match(await read(1), /已连接 A/);
    const endpoints = () =>
      region(1)
        .locator("path + circle")
        .evaluateAll((nodes) =>
          nodes.map((v) => [v.cx.baseVal.value, v.cy.baseVal.value]),
        );
    assert.deepEqual(await endpoints(), [
      [76, 21],
      [76, 9],
    ]);
    await drag(1, 0.15, 0.31, 0.86, 0.75);
    await wait(420);
    assert.match(await read(1), /缺少右声道/);
    assert.deepEqual(await endpoints(), [
      [76, 21],
      [76, 9],
    ]);
    await drag(2, 0.47, 0.25, 0.75, 0.73);
    assert.match(await read(2), /2 \/ 2/);
    await tap(2);
    assert.match(await read(2), /1 \/ 2/);
    await tap(2, 1);
    await tap(2);
    await region(2).press("ArrowDown");
    await region(2).press("ArrowRight");
    await wait(480);
    assert(await btn(2, 1).isDisabled());
    assert.match(await read(2), /2 \/ 2/);
    console.log("cycle, focus, routing, history passed");
    await drag(3, 0.3, 0.6, 0.4, 0.1, true);
    assert.match(await read(3), /松开摆放/);
    await p.mouse.up();
    await wait(400);
    const drop = async (count, action) =>
      region(3).evaluate(
        async (el, [n, action]) => {
          const data = new DataTransfer();
          for (let i = 0; i < n; i++) {
            const canvas = document.createElement("canvas");
            canvas.width = i ? 90 : 180;
            canvas.height = 140;
            const blob = await new Promise((res) => canvas.toBlob(res));
            data.items.add(new File([blob], i + ".png", { type: "image/png" }));
          }
          const b = el.getBoundingClientRect();
          for (const type of ["dragover", action])
            el.dispatchEvent(
              new DragEvent(type, {
                bubbles: true,
                cancelable: true,
                dataTransfer: data,
                clientX: b.left + 120,
                clientY: b.top + 80,
              }),
            );
        },
        [count, action],
      );
    const photos = region(3).locator("img");
    const checkGray = async () =>
      assert(
        await photos.evaluateAll(
          (xs) =>
            xs.length === 3 &&
            xs.every((e) => getComputedStyle(e).filter.includes("grayscale")),
        ),
      );
    await checkGray();
    await drop(2, "dragleave");
    assert.equal(await photos.count(), 3);
    await drop(2, "drop");
    await wait(520);
    assert.equal(await photos.count(), 2);
    assert(
      (await photos.first().boundingBox()).width >
        (await photos.last().boundingBox()).width,
    );
    await drop(5, "drop");
    await wait(80);
    assert.match(await read(3), /最多四张/);
    assert.equal(await photos.count(), 2);
    await tap(3);
    await checkGray();
    await drag(4, 0.425, 0.77, 0.02, 0.02);
    await drag(4, 0.12, 0.28, 0.66, 0.28);
    const subtree = region(4).locator("[data-copy]");
    assert.equal(await subtree.locator("line").count(), 3);
    assert.equal(await subtree.locator("circle").count(), 3);
    assert.equal(await region(4).locator("line").count(), 7);
    await tap(4, 2);
    await tap(4, 4);
    assert.equal(await subtree.locator("line").count(), 1);
    await tap(5, 6);
    await tap(5, 3);
    await wait(650);
    assert.match(await read(5), /未保存/);
    await tap(5, 3);
    await wait(860);
    assert.match(await read(5), /紧急 2/);
    assert(await btn(5).evaluate((el) => el === document.activeElement));
    await tap(5, 1);
    assert.match(await read(5), /升级/);
    console.log("drop, clone, save and retry passed");
    await p.mouse.move(1, 1);
    await p.evaluate((names) => {
      for (const n of names)
        document.querySelector("#show-" + n + " .guide-button").click();
    }, names);
    const seen = names.map(() => new Set());
    for (let i = 0; i < 42; i++) {
      const data = await p.evaluate(
        (names) =>
          names.map((n) => {
            let el = document.querySelector(
              "#show-" + n + " .guide-preview .rm-field",
            );
            return el && el.dataset.state + " " + el.innerText;
          }),
        names,
      );
      data.forEach((v, k) => {
        if (v) seen[k].add(v);
      });
      await wait(220);
    }
    console.log(
      "observed states",
      seen.map((a) => a.size),
    );
    assert(seen.every((a) => a.size > 1));
    for (const [i, pattern] of [
      [0, /01 \/ 03/],
      [1, /已连接 A/],
      [2, /3 \/ 3/],
      [3, /松开摆放/],
      [4, /3 条内部连线/],
      [5, /未保存/],
    ])
      assert(
        [...seen[i]].some((v) => pattern.test(v)),
        names[i],
      );
    await click("#show-path-history .guide-button");
    await q("#show-path-history [data-tour-drag]").waitFor({
      state: "attached",
    });
    const where = await q("#show-path-history .stage").boundingBox();
    await p.mouse.move(
      where.x + where.width * 0.5,
      where.y + where.height * 0.5,
    );
    await wait(220);
    assert.equal(await q("#show-path-history .guide-preview").count(), 0);
    assert.equal(await q("#show-path-history [data-tour-drag]").count(), 0);
    await click("[aria-label=深色模式]");
    await checkGray();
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
