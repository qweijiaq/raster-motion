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
    let p = await b.newPage({ viewport: { width: 1440, height: 1180 } });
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
      "photo-curtain",
      "margin-flow",
      "path-reverse",
      "bridge-line",
      "frame-step",
      "evidence-sides",
      "chapter-days",
      "ink-sample",
    ];
    const field = (i) => q("#show-" + names[i] + " .stage .rm-field"),
      button = (i, j = 0) => field(i).locator("button").nth(j);
    assert.equal(await q(".collection article").count(), 209);
    await field(0).evaluate((el) =>
      window.scrollBy({
        top: el.getBoundingClientRect().top - 112,
        behavior: "instant",
      }),
    );
    await wait(360);
    const xy = async (l) => l.boundingBox();
    const slide = field(0).locator('[role="slider"]');
    let r = await xy(slide);
    await p.mouse.move(r.x + 20, r.y + 25);
    await p.mouse.down();
    await p.mouse.move(r.x + r.width * 0.75, r.y + 25, { steps: 8 });
    await p.mouse.up();
    assert.equal(await slide.getAttribute("aria-valuenow"), 75);
    await slide.press("ArrowLeft");
    assert.equal(await slide.getAttribute("aria-valuenow"), 74);
    await slide.dblclick();
    assert.equal(await slide.getAttribute("aria-valuenow"), 50);
    const second = field(1).getByText("02", { exact: true });
    let top = (await xy(second)).y;
    await button(1).click();
    await wait(850);
    assert((await xy(second)).y > top + 2);
    let dot = field(2).locator("circle").last();
    let x = (await xy(dot)).x;
    await button(2).click();
    await wait(750);
    assert((await xy(dot)).x > x + 120);
    await button(3).click();
    await wait(400);
    const last = field(3).getByText("他又想起", { exact: false });
    let y = (await xy(last)).y;
    await button(3).click();
    await wait(370);
    assert.equal((await xy(last)).y, y);
    await button(3).click();
    await wait(400);
    assert((await xy(last)).y < y - 10);
    const video = field(4).locator("video");
    for (let j of [0, 1, 1]) {
      await button(4, j).click();
      await wait(140);
    }
    await button(4, 2).click();
    assert.equal(await field(4).locator("img").count(), 1);
    await button(4, 1).click();
    await wait(160);
    await button(4, 3).click();
    await wait(220);
    assert.equal(
      await video.evaluate((v) => Math.floor(v.currentTime * 24)),
      8,
    );
    assert(
      await field(4).evaluate((el) => {
        const c = document.createElement("canvas"),
          v = el.querySelector("video");
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext("2d").drawImage(v, 0, 0);
        return c.toDataURL() === el.querySelector("img").src;
      }),
    );
    const item = button(5);
    x = (await xy(item)).x;
    await item.click();
    await wait(440);
    assert((await xy(item)).x > x + 80);
    await item.click();
    await wait(440);
    assert(Math.abs((await xy(item)).x - x) < 1);
    await button(6, 0).click();
    await wait(460);
    assert.match(await button(6, 5).getAttribute("aria-label"), /2天/);
    assert.equal(await button(6, 3).getAttribute("aria-pressed"), "true");
    for (const j of [1, 2, 0]) {
      await button(7, j).press("Enter");
      console.log("sample", j, await field(7).innerText());
      assert(
        (await field(7).innerText()).includes(
          ["#EBEAE6", "#242424", "#FF7253"][j],
        ),
      );
    }
    for (const type of ["paste", "drop"]) {
      await field(7).evaluate(async (el, type) => {
        const c = document.createElement("canvas");
        c.width = 720;
        c.height = 236;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fafafa";
        ctx.fillRect(0, 0, 720, 236);
        ctx.fillStyle = "#181818";
        ctx.fillRect(355, 60, 10, 90);
        const blob = await new Promise((res) => c.toBlob(res));
        const data = new DataTransfer();
        data.items.add(new File([blob], "ink.png", { type: "image/png" }));
        el.dispatchEvent(
          type === "paste"
            ? new ClipboardEvent(type, { bubbles: true, clipboardData: data })
            : new DragEvent(type, { bubbles: true, dataTransfer: data }),
        );
      }, type);
      await button(7, 3).waitFor();
      await button(7, 1).click();
      assert((await field(7).innerText()).includes("#181818　#FAFAFA"));
      await button(7, 0).click();
      assert((await field(7).innerText()).includes("请点字迹"));
      await button(7, 3).click();
    }
    console.log("interaction checks passed");
    await p.mouse.move(1, 1);
    await p.evaluate((names) => {
      for (const n of names)
        document.querySelector("#show-" + n + " .guide-button").click();
    }, names);
    let states = names.map(() => new Set());
    for (let i = 0; i < 42; i++) {
      const data = await p.evaluate(
        (names) =>
          names.map((n) => {
            let e = document.querySelector(
              "#show-" + n + " .guide-preview .rm-field",
            );
            return e ? [e.dataset.state, e.innerText].join("") : null;
          }),
        names,
      );
      data.forEach((v, k) => {
        if (v) states[k].add(v);
      });
      await wait(230);
    }
    console.log(
      "visible tour states",
      states.map((v) => v.size),
    );
    assert(states.every((v) => v.size > 1));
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
