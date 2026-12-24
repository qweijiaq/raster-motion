const { chromium } = require("playwright-core"),
  verifyTemporaryProfile = require("./test-profile.cjs"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  let dir;
  try {
    dir = verifyTemporaryProfile();
    let p = await b.newPage({ viewport: { width: 1366, height: 768 } });
    p.setDefaultTimeout(6500);
    const base = "http://127.0.0.1:" + (process.env.PORT || 4527);
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);

    await p.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (s) => {
            window.captured = s;
          },
        },
      }),
    );
    const snap = async (n) => p.screenshot({ path: n + ".jpg", quality: 92 }),
      go = async (path = "", ms = 550) => {
        await p.goto(base + path);
        await wait(ms);
      },
      tab = async (n) => p.getByRole("tab", { name: n, exact: true }).click(),
      button = (n) => p.getByRole("button", { name: n, exact: true }),
      log = (...v) => console.log(...v),
      size = (width, height) => p.setViewportSize({ width, height });
    const url = "/topics/markdown";
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      if (location.search.includes("dark=1"))
        localStorage.setItem("raster-motion-theme", "dark");
      window.concurrent = 0;
      window.peak = 0;
      const old = HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode = async function () {
        window.peak = Math.max(window.peak, ++window.concurrent);
        try {
          return await old.call(this);
        } finally {
          window.concurrent--;
        }
      };
    });
    const dom = async () =>
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        p.url(),
      );
    const hit = async (loc, container = null) => {
      const test = await loc.evaluate((e, sel) => {
        const r = e.getBoundingClientRect(),
          x = r.left + r.width / 2,
          y = r.top + r.height / 2;
        const canReach =
          x >= 0 &&
          x < innerWidth &&
          y >= 0 &&
          y < innerHeight &&
          e.contains(document.elementFromPoint(x, y));
        const c = sel ? e.closest(sel)?.getBoundingClientRect() : null;
        return {
          canReach,
          rect: [x, y, r.width, r.height],
          inside:
            !c ||
            (r.top >= c.top - 1 &&
              r.bottom <= c.bottom + 1 &&
              r.right <= c.right + 1 &&
              r.left >= c.left - 1),
        };
      }, container);
      assert(
        test.canReach && test.inside,
        loc.toString() + " " + JSON.stringify(test),
      );
    };
    const view = async (n) => {
      if (process.env.SHOTS) await snap(process.env.SHOTS + "/" + n);
    };
    const press = (k) => p.keyboard.press(k);
    const flag = process.env.ONLY;
    if (!flag || flag === "cases") {
      for (const w of [320, 1280]) {
        await size(w, w === 320 ? 740 : 900);
        for (const name of [
          "tool-cluster",
          "standard-tabs",
          "simple-select",
          "confirm-dialog",
          "side-drawer",
          "faq-panel",
          "breadcrumb",
          "tag-fold",
          "loop-gallery",
          "option-search",
        ]) {
          await go(
            "/?s=" + name + "&dark=" + (w === 1280 ? 1 : 0) + "#case-" + name,
            710,
          );
          const scenes = q(".sheet [aria-label=切换场景] button"),
            f = q(".sheet .stage-content .rm-field"),
            b = f.locator("button");
          await f.waitFor();
          assert.equal(await scenes.count(), 3, name);
          await scenes.last().click();
          await wait(360);
          const mode = async (n) =>
            assert.equal(await f.getAttribute("data-state"), String(n), name);
          const last = async (loc) => {
            await loc.scrollIntoViewIfNeeded();
            await wait(90);
            await hit(loc, ".rm-field");
            await loc.click();
          };
          if (name === "tool-cluster") {
            const trigger = f.locator(".rf-action"),
              tabs = f.getByRole("tab"),
              tools = f.locator("[data-tool]");
            await trigger.click();
            for (let i = 0; i < 3; i++) {
              await tabs.nth(i).click();
              await wait(385);
              assert.equal(await tools.count(), 6);
              for (const tool of await tools.all())
                await hit(tool, ".rm-field");
            }
            await view("tools" + w);
            await tools.last().click();
            assert.equal(await f.locator(".rm-h span").innerText(), "页码");
            assert(
              await trigger.evaluate((el) => el === document.activeElement),
            );
            await trigger.press("Enter");
            await wait(380);
            assert(
              await tabs.last().evaluate((el) => el === document.activeElement),
            );
            await press("Home");
            await press("Tab");
            assert.equal(
              await p.evaluate(() => document.activeElement.innerText),
              "字体",
            );
            await press("Escape");
            await mode(0);
            assert(
              await trigger.evaluate((el) => el === document.activeElement),
            );
          }
          if (name === "standard-tabs") {
            const tabs = f.getByRole("tab");
            assert.equal(await tabs.count(), 24);
            await tabs.first().press("End");
            await wait(450);
            await mode(23);
            await hit(tabs.last(), ".rm-field");
            assert(await b.last().isDisabled());
            const residual = await f.evaluate((e) => {
              const a = e
                  .querySelector("[aria-selected=true]")
                  .getBoundingClientRect(),
                m = e
                  .querySelector("[role=tablist]>span")
                  .getBoundingClientRect();
              return Math.abs(a.left - m.left) + Math.abs(a.width - m.width);
            });
            assert(residual < 2, "tab marker " + residual);
            await press("ArrowRight");
            await mode(0);
          }
          if (name === "simple-select") {
            await b.first().click();
            await press("End");
            await wait(620);
            assert.equal(await f.locator("[role=option]").count(), 120);
            await hit(b.last(), ".rm-field");
            await view("select" + w);
            await press("Enter");
            await mode(119);
            await b.first().click();
            await press("Home");
            await press("Escape");
            await mode(119);
            await q(".sheet").waitFor();
          }
          if (name === "confirm-dialog") {
            await b.first().click();
            await wait(450);
            const para = f.locator("[role=dialog] p");
            await hit(b.last(), ".rm-field");
            await para.press("End");
            await wait(550);
            assert(
              await para.evaluate(
                (e) =>
                  e.scrollTop > 0 &&
                  e.scrollTop + e.clientHeight >= e.scrollHeight - 2,
              ),
            );
            await hit(b.last(), ".rm-field");
            await view("dialog" + w);
            await b.last().click();
            await mode(1);
            assert(
              await b.first().evaluate((e) => e === document.activeElement),
            );
          }
          if (name === "side-drawer") {
            await b.first().click();
            await wait(550);
            assert.equal(await b.count(), 62);
            await last(b.nth(60));
            await mode(59);
            await b.first().click();
            await wait(560);
            await hit(b.nth(60), ".rm-field");
            await press("Escape");
          }
          if (name === "faq-panel") {
            await b.first().click();
            await wait(550);
            const body = f.locator("p").first();
            await body.press("End");
            await wait(420);
            assert(await body.evaluate((e) => e.scrollTop > 0));
            await last(b.last());
            await wait(720);
            await mode(12);
            await hit(b.last(), ".rm-field");
            assert(
              await f
                .locator("p")
                .last()
                .evaluate(
                  (e) =>
                    e.getBoundingClientRect().bottom <=
                    e.closest(".question-list").getBoundingClientRect().bottom +
                      2,
                ),
            );
          }
          if (name === "breadcrumb") {
            await mode(11);
            await b.nth(1).click();
            await wait(280);
            assert.equal(await f.locator("[data-ancestor]").count(), 9);
            await last(f.locator("[data-ancestor]").last());
            await mode(9);
          }
          if (name === "tag-fold") {
            await b.first().click();
            const more = f.locator(".more-tags");
            assert.equal(await more.locator("span").count(), 45);
            await more.press("End");
            await wait(640);
            assert(
              await more.evaluate(
                (e) =>
                  e.scrollTop > 0 &&
                  e.scrollTop + e.clientHeight >= e.scrollHeight - 2,
              ),
            );
            await hit(b.first(), ".rm-field");
            await b.first().click();
            await mode(0);
          }
          if (name === "loop-gallery") {
            const prints = f.locator("[data-print]");
            await prints.first().press("End");
            await wait(410);
            await hit(prints.last(), ".rm-field");
            await prints.last().click();
            await mode(60);
            await wait(465);
            await press("ArrowRight");
            await mode(1);
            await press("ArrowLeft");
            await mode(60);
            await press("Escape");
            await wait(480);
            assert(
              await prints.last().evaluate((e) => e === document.activeElement),
            );
            await view("plates" + w);
          }
          if (name === "option-search") {
            await b.first().click();
            await wait(520);
            const input = f.locator("input");
            await input.fill("120");
            assert.equal(await f.locator("[role=option]").count(), 1);
            await input.press("Enter");
            assert.match(await b.first().innerText(), /120/);
          }
          await dom();
          await scenes.first().click();
          log(w, name, "OK");
        }
      }
    }
    if (!flag || flag === "topics") {
      await size(320, 638);
      const mdImages = Array.from(
        { length: 60 },
        (_, i) =>
          "![" +
          (i === 59 ? "图版" + "W".repeat(160) : "图" + i) +
          "](/plates/sea.jpg)",
      ).join(" ");
      const md =
        "# 排印试验\n\n校样\n\n## " +
        "段落".repeat(80) +
        "\n\n" +
        mdImages +
        "\n\n" +
        "ABC01234".repeat(3000) +
        "\n\n" +
        Array.from(
          { length: 80 },
          (_, i) =>
            "## 标题" +
            i +
            "\n\n" +
            "[查看原文](https://example.com) ".repeat(14),
        ).join("\n\n");
      await go(url);
      await q("input[type=file]").setInputFiles({
        name: "test.md",
        mimeType: "text/markdown",
        buffer: Buffer.from(md),
      });
      await wait(560);
      await tab("阅读");
      await wait(350);
      await dom();
      const photos = q(".paper .strip .md-photo");
      assert.equal(await photos.count(), 6);
      await click(".paper .strip figcaption button");
      await wait(410);
      assert.equal(await photos.count(), 60);
      assert(
        await photos.evaluateAll((nodes) =>
          nodes.every((n) => n.offsetWidth >= 88 && n.offsetHeight > 65),
        ),
      );
      await photos.last().scrollIntoViewIfNeeded();
      await wait(290);
      await view("strip");
      await photos.last().click();
      await wait(480);
      await hit(q(".viewer button").last(), ".viewer");
      await hit(q(".viewer button").nth(1), ".viewer");
      await view("caption");
      await q(".viewer button").last().click();
      await wait(180);
      assert.equal(await q(".viewer img").getAttribute("alt"), "图0");
      await press("Escape");
      await q(".viewer").waitFor({ state: "detached" });
      assert(await photos.last().evaluate((e) => e === document.activeElement));
      await button("目录").click();
      await q(".reader-pop.toc button").last().click();
      await wait(850);
      assert(
        await q(".paper h2")
          .last()
          .evaluate(
            (e) =>
              e.getBoundingClientRect().top < innerHeight &&
              e.getBoundingClientRect().bottom > 0,
          ),
      );
      await tab("源码");
      assert.equal(await q(".md-editor textarea").inputValue(), md);
      log(
        "MD",
        md.length,
        "characters; 60 photos, 82 headings and 1120 links OK",
      );
      await go("/topics/photography");
      await q(".photo-lab").waitFor();
      const importBatch = async (type, count) =>
        p.evaluate(
          async ({ type, count }) => {
            const pic = type === "image";
            const names = pic
                ? [
                    "sea",
                    "home",
                    "tower",
                    "valley",
                    "lake",
                    "hills",
                    "glacier",
                    "ridge",
                    "museum",
                  ].map((n) => n + ".jpg")
                : ["dawn-zh.mp3"],
              originals = await Promise.all(
                names.map(async (name) => {
                  const res = await fetch("/plates/" + name);
                  if (!res.ok) throw new Error(name);
                  return res.blob();
                }),
              ),
              d = new DataTransfer();
            for (let i = 0; i < count; i++)
              d.items.add(
                new File(
                  [originals[i % originals.length]],
                  "proof-" + "A".repeat(135) + i + (pic ? ".jpg" : ".mp3"),
                  { type: pic ? "image/jpeg" : "audio/mpeg" },
                ),
              );
            if (pic)
              d.items.add(
                new File(["not an image"], "broken.jpg", {
                  type: "image/jpeg",
                }),
              );
            const f = document.querySelector(".live-edition input[type=file]");
            f.files = d.files;
            f.dispatchEvent(new Event("change", { bubbles: true }));
          },
          { type, count },
        );
      await importBatch("image", 60);
      await p.waitForFunction(
        () => document.querySelectorAll(".film button").length === 69,
      );
      await wait(400);
      const peak = await p.evaluate(() => window.peak);
      assert(peak <= 3 && peak > 0);
      assert.match(await q(".photo-lab [role=status]").innerText(), /跳过 1/);
      await dom();
      await p.waitForFunction(() => {
        const img = document.querySelector(".film img");
        return img && img.naturalWidth > 0;
      });
      assert(
        await q(".film img")
          .first()
          .evaluate(
            (el) => Math.max(el.naturalWidth, el.naturalHeight) === 512,
          ),
      );
      await button("放映 ↗").click();
      await wait(380);
      assert(
        await q(".viewer img").evaluate(
          (el) => Math.max(el.naturalWidth, el.naturalHeight) > 512,
        ),
      );
      await hit(q(".viewer-filename"));
      await click(".viewer-filename");
      await wait(100);
      assert(await q(".viewer-label>span").isVisible());
      await hit(q(".viewer button").last(), ".viewer");
      await click(".viewer-filename");
      await view("viewer");
      await q(".viewer button").last().click();
      assert((await q(".viewer img").getAttribute("alt")).endsWith("1.jpg"));
      await press("Escape");
      await q(".viewer").waitFor({ state: "detached" });
      await p.getByRole("radio", { name: "网格" }).click();
      await q(".contact>div").nth(59).locator("button").first().click();
      await wait(650);
      assert((await q(".print-view h2").textContent()).endsWith("59.jpg"));
      log(
        "Photography 60 JPG + 1 invalid, peak decode",
        peak,
        "grid and viewer OK",
      );
      await go("/topics/music");
      await q(".queue").waitFor();
      await importBatch("audio", 80);
      await wait(550);
      assert.equal(await q(".queue .track-row").count(), 82);
      await dom();
      const lastTrack = q(".track-row").last();
      await lastTrack.locator("button").nth(1).click();
      await wait(460);
      assert(
        (
          await q(".track-row")
            .nth(80)
            .getByRole("button")
            .first()
            .getAttribute("aria-label")
        ).endsWith("79"),
      );
      assert(
        await q(".queue").evaluate(
          (e) =>
            e.scrollTop > 0 &&
            e.scrollHeight > e.clientHeight &&
            e.clientHeight < innerHeight,
        ),
      );
      await view("queue");
      log("82 entries with long names and last row reorder OK");
      await go("/topics/forms");
      await click(".live-edition form button[type=submit]");
      await wait(380);
      const input = q(".live-edition form input"),
        email = "x".repeat(58) + "@" + "y".repeat(55) + ".com";
      await input.nth(0).fill("文".repeat(40));
      await input.nth(1).fill(email);
      await click(".live-edition form button[type=submit]");
      await wait(440);
      assert((await q(".live-edition dl").innerText()).includes(email));
      await dom();
      await view("booking");
      log("40 character name and " + email.length + " character address OK");
      for (const name of ["anatomy", "data", "forms", "music", "photography"]) {
        await go("/topics/" + name, 700);
        await tab("拆解");
        await wait(350);
        await q(".issue-study>div:first-child button").last().click();
        await wait(350);
        await dom();
        await tab("源码");
        await wait(300);
        const files = q(".file-rail button");
        await files.last().click();
        await wait(440);
        await dom();
        await hit(q(".source-desk .issue-copy"));
        await q(".source-desk .issue-copy").click();
        assert(await p.evaluate(() => window.captured?.length > 30));
        log(name, "last study, last file and copy OK");
      }
    }
    assert.deepEqual(err, []);
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
