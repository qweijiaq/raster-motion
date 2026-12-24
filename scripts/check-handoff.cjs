const { chromium } = require("playwright-core");
const { execSync } = require("node:child_process");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const base = process.env.RASTER_URL || "http://127.0.0.1:4527";
(async () => {
  const prev = execSync("ps ax -o command", { encoding: "utf8" });
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    if (process.platform === "darwin") {
      const line = execSync("ps ax -o command", { encoding: "utf8" })
        .split("\n")
        .find(
          (s) =>
            !prev.includes(s) &&
            s.startsWith(
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --",
            ) &&
            s.includes("--remote-debugging-pipe"),
        );
      assert(line?.includes("--use-mock-keychain"));
      dir = line.match(/--user-data-dir=(\S+)/)[1];
      console.log(dir, "--use-mock-keychain");
    }
    const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
    const errors = [];
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      if (!localStorage.getItem("seeded")) {
        localStorage.setItem(
          "raster-lab-picks-v1",
          JSON.stringify(["folio/目录落点"]),
        );
        localStorage.setItem("seeded", "1");
      }
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (s) => {
            window.lastCopy = s;
          },
        },
      });
    });
    const q = (s) => p.locator(s),
      btn = (name) => p.getByRole("button", { name, exact: true }),
      copied = () => p.evaluate(() => window.lastCopy);
    for (const path of ["/", "/collection", "/lab"]) {
      await p.goto(base + path);
      const lab = path === "/lab";
      const input = q(lab ? ".chooser input" : ".find-pattern input");
      const titles = q(lab ? "ol li h2" : ".collection .caption h2");
      await p.waitForFunction(
        () => !!localStorage.getItem("raster-bookmarks-v1"),
      );
      await input.fill("dropdown");
      await p.waitForFunction(
        () =>
          document.querySelectorAll("ol li h2,.collection .caption h2")
            .length === 2,
      );
      assert.deepEqual(await titles.allTextContents(), [
        "选择框",
        "可搜索下拉框",
      ]);
      for (const query of ["select", "F201", "下拉框"]) {
        await input.fill(query);
        assert.equal(await titles.first().innerText(), "选择框");
      }
      await input.fill("markdown");
      await q('.topic-results a[href="/topics/markdown"]').waitFor();
      assert.equal(await titles.count(), 5);
      if (lab) {
        await input.fill("201");
        await btn("收藏选择框").click();
        assert.equal(
          await btn("收藏选择框").getAttribute("aria-pressed"),
          "true",
        );
      }
    }
    await p.goto(base);
    await q("#show-simple-select .keep-pattern[aria-pressed=true]").waitFor();
    assert.equal(
      (
        await p.evaluate(() =>
          JSON.parse(localStorage.getItem("raster-bookmarks-v1")),
        )
      ).length,
      2,
    );
    await q("#show-simple-select .caption").click();
    await q(".sheet").waitFor();
    assert(await q("#output").isHidden());
    await btn("关闭详情").click();
    await q(".sheet").waitFor({ state: "detached" });
    await p.waitForURL(base + "/");
    await q("#show-simple-select .open-code").click();
    await q("#output").waitFor();
    await q(".sheet [role=combobox]").click();
    await p.keyboard.press("End");
    await p.keyboard.press("Escape");
    assert(await q(".sheet").isVisible());
    assert.equal(
      await q(".sheet [role=combobox]").getAttribute("aria-expanded"),
      "false",
    );
    assert((await q(".sheet [role=combobox]").innerText()).includes("PNG"));
    await btn("可复用组件").click();
    await q(".take-code").click();
    assert.match(await copied(), /export default Select;/);
    assert.doesNotMatch(await copied(), /function Field|data:image/);
    await q(".share-row button").click();
    const link = await copied();
    assert.equal(link, base + "/motion/simple-select");
    await p.getByRole("tab", { name: "动效 CSS", exact: true }).click();
    await q(".take-code").click();
    assert.match(await copied(), /prefers-reduced-motion/);
    await p.getByRole("tab", { name: "AI 提示词" }).click();
    await btn("下一个 →").click();
    await q(".delivery-nav [role=tab][aria-selected=true]").waitFor();
    assert.equal(
      await q(".delivery-nav [aria-selected=true]").innerText(),
      "AI 提示词",
    );
    assert(await q("#output").isVisible());
    assert(!p.url().includes("simple-select"));
    await p.goBack();
    await q(".sheet").waitFor({ state: "detached" });
    await p.goForward();
    await q(".sheet").waitFor();
    await p.goto(link);
    assert.equal(await q("#motion-title").innerText(), "选择框");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(base + "/topics/photography#study-8");
    const bounds = await q(
      ".issue-study>div [aria-pressed=true]",
    ).boundingBox();
    assert(bounds.x >= 0 && bounds.x + bounds.width <= 390);
    await p.goto(base + "/topics/forms#study-3");
    const demo = q(".lesson-demo");
    await demo.getByText("16:00", { exact: true }).click();
    assert((await demo.locator(".admission").innerText()).includes("¥ 80"));
    await q(".undo-limit").click();
    assert((await demo.locator(".admission").innerText()).includes("¥ 320"));
    for (const width of [390, 820]) {
      await p.setViewportSize({ width, height: 844 });
      await p.goto(base + "/#case-simple-select/code");
      await q(".sheet #output").waitFor();
      await p.waitForTimeout(560);
      assert(
        await q(".sheet").evaluate(
          (el) => el.scrollWidth <= el.clientWidth + 1,
        ),
        "Horizontal overflow at " + width,
      );
      const copy = await q(".sheet .take-code").boundingBox();
      assert(
        copy.x >= 0 &&
          copy.x + copy.width <= width &&
          copy.y + copy.height <= 844,
      );
    }
    assert.deepEqual(errors, []);
    console.log(
      "Search, bookmark migration, detail history, output, mobile study and undo passed",
    );
  } finally {
    await b.close();
    if (dir)
      assert(!fs.existsSync(dir), "Temporary browser profile was not removed");
  }
})();
