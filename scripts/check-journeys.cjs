const { chromium } = require("playwright-core"),
  verify = require("./test-profile.cjs"),
  assert = require("node:assert/strict"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verify();
    const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
    p.setDefaultTimeout(12000);
    const base = "http://127.0.0.1:" + (process.env.PORT || 4527);
    const q = (s) => p.locator(s),
      wait = (ms) => p.waitForTimeout(ms),
      go = async (path) => {
        await p.goto(base + path);
        await wait(450);
      },
      snap = async (n) => {
        if (process.env.SHOTS)
          await p.screenshot({
            path: process.env.SHOTS + "/" + n + ".jpg",
            quality: 92,
          });
      };
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      localStorage.setItem("raster-motion-lang", "zh");
      localStorage.setItem(
        "raster-motion-theme",
        innerWidth < 500 ? "dark" : "light",
      );
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (s) => (window.outputText = s) },
      });
    });
    const tab = async (name) => {
      await p.getByRole("tab", { name, exact: true }).click();
      await wait(270);
    };
    const radio = (name) => p.getByRole("radio", { name, exact: true }).click();
    const button = (name) => p.getByRole("button", { name, exact: true });
    const dom = async () =>
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        p.url(),
      );
    for (const width of [1366, 360]) {
      await p.setViewportSize({ width, height: width < 500 ? 800 : 900 });
      await go("/");
      await dom();
      await snap("edition" + width);
      const live = q(".live-edition");
      async function inspect(title, number, file, viaCue = false) {
        await q(".study-cue").filter({ hasText: title }).waitFor();
        await dom();
        if (viaCue) await q(".study-cue").click();
        else await tab("拆解");
        const h = q(".issue-study header h2");
        await h.waitFor();
        assert.equal(await h.innerText(), title);
        assert.equal(new URL(p.url()).hash, "#study-" + number);
        await dom();
        await tab("源码");
        const mark = q(".source-desk pre mark");
        await mark.waitFor();
        const activeFile = q(".file-rail [aria-pressed=true]");
        assert(
          await activeFile.evaluate((b) => {
            const rail = b.parentElement.getBoundingClientRect(),
              r = b.getBoundingClientRect();
            return (
              r.left >= rail.left - 1 && r.left + r.width / 2 <= rail.right + 1
            );
          }),
          file + " active file in sight",
        );
        assert((await q(".source-back").innerText()).includes(title));
        assert.equal(
          await q(".file-rail [aria-pressed=true]").innerText(),
          file,
        );
        assert(
          await mark.evaluate((el) => {
            const r = el.getBoundingClientRect(),
              parent = el.parentElement.getBoundingClientRect();
            return (
              r.bottom > parent.top &&
              r.top < parent.bottom &&
              el.textContent.length > 50
            );
          }),
          title,
        );
        await dom();
        await q(".source-desk .issue-copy").click();
        assert.equal(
          await p.evaluate(() => window.outputText),
          await q(".source-desk pre").textContent(),
        );
        if (number === 9) await snap("source" + width);
        await tab("体验");
        await dom();
        console.log(width, title, file, "source and return OK");
      }
      await go("/topics/photography");
      await radio("网格");
      await live
        .locator(".contact>div")
        .nth(4)
        .locator("button")
        .first()
        .click();
      await wait(700);
      const photo = await live.locator(".print-view h2").textContent();
      await snap("photo" + width);
      await inspect("从缩略图展开", 9, "Photography.tsx", true);
      assert.equal(await live.locator(".print-view h2").textContent(), photo);
      await button("放映 ↗").click();
      await p.keyboard.press("ArrowRight");
      await p.keyboard.press("Escape");
      await q(".viewer").waitFor({ state: "detached" });
      await inspect("全屏放映", 3, "markdown/Lightbox.tsx");
      await go("/topics/music");
      await button("静音").click();
      await inspect("静音记忆", 4, "Music.tsx");
      assert.equal(
        await live.locator(".gain button").getAttribute("aria-pressed"),
        "true",
      );
      await go("/topics/anatomy");
      await radio("错峰");
      await inspect("列表错峰", 6, "Anatomy.tsx");
      assert.equal(
        await live
          .getByRole("radio", { name: "错峰" })
          .getAttribute("aria-checked"),
        "true",
      );
      await go("/topics/data");
      await radio("折线");
      await inspect("趋势读数", 3, "Report.tsx");
      await live.locator(".year button").nth(4).click();
      await inspect("月度明细", 4, "Report.tsx");
      assert.equal(
        await live.locator(".year button").nth(4).getAttribute("aria-pressed"),
        "true",
      );
      await go("/topics/forms");
      assert(await button("减少人数").isDisabled());
      await button("增加人数").click();
      await inspect("人数边界", 3, "Booking.tsx");
      assert.equal(await live.locator(".party b").innerText(), "2");
      await button("下一步 →").click();
      // A settled layout hides overflow during the first frame of the slide.
      const initialWidth = await live.locator(".ticket-phase").evaluate((el) => {
        const slide = el.getAnimations().find((a) => a.animationName === "step-in");
        if (slide) {
          slide.pause();
          slide.currentTime = 0;
        }
        const extra = document.documentElement.scrollWidth - innerWidth;
        slide?.play();
        return extra;
      });
      assert.equal(initialWidth, 0, "Step transition overflows the viewport");
      await live.locator("input").first().fill("徐");
      await button("下一步 →").click();
      await inspect("失焦校验", 4, "Booking.tsx");
      assert.equal(await live.locator("input").first().inputValue(), "徐");
      await go("/topics/markdown");
      const task = q(".paper .task button").first();
      await task.evaluate((e) =>
        window.scrollBy({
          top: e.getBoundingClientRect().top - innerHeight * 0.74,
          behavior: "instant",
        }),
      );
      await wait(380);
      await task.click();
      const checked = await task.getAttribute("aria-checked");
      await tab("拆解");
      assert.match(
        await q(".plate-switch span").first().innerText(),
        /^20\s*\//,
      );
      await tab("阅读");
      assert.equal(await task.getAttribute("aria-checked"), checked);
      await dom();
      console.log(width, "Markdown task study and return OK");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
