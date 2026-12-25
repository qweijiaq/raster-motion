// Verify outcomes independently of the synthetic tours. Keep the user's clipboard untouched.
const { chromium } = require("playwright-core");
const verify = require("./test-profile.cjs"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const origin = "http://127.0.0.1:" + (process.env.PORT || 4527);
async function run() {
  const browser = await chromium.launch({ channel: "chrome" });
  let profile;
  try {
    profile = verify();
    const p = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    const errors = [];
    p.setDefaultTimeout(5500);
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
      window.saved = [];
      Object.defineProperty(navigator, "clipboard", {
        value: {
          async writeText(text) {
            if (window.deny) throw Error("denied");
            window.saved.push(text);
          },
        },
      });
    });
    await p.goto(origin + "/collection", { timeout: 40000 });
    await p.waitForFunction(
      () =>
        document.querySelectorAll(
          ".collection article .stage-content>[data-craft]",
        ).length === 373,
      null,
      { timeout: 30000 },
    );
    const demo = (slug) =>
      p.locator("#show-" + slug + " .stage-content>[data-craft]");
    const focus = async (el) =>
      assert(
        await el.evaluate((e) => document.activeElement === e),
        await el.getAttribute("class"),
      );
    const center = async (el) => {
      await el.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await p.waitForTimeout(120);
    };
    const drag = async (el, dx) => {
      const r = await el.boundingBox();
      await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
      await p.mouse.down();
      await p.mouse.move(r.x + r.width / 2 + dx, r.y + r.height / 2, {
        steps: 10,
      });
      await p.mouse.up();
    };
    const page = demo("yearbook-calendar");
    assert.equal(await page.locator("[aria-hidden=true] button").count(), 0);
    const next = page.locator("button.yc2-chev").last();
    await page.locator("button.yc2-day").last().click();
    await next.click();
    await page
      .locator('button.yc2-day[aria-pressed=true][aria-label="2月28日"]')
      .waitFor();
    await focus(next);
    await p.keyboard.press("Tab");
    await p.keyboard.press("ArrowLeft");
    await focus(page.locator('button.yc2-day[aria-label="2月27日"]'));
    const year = page.locator("button.yc2-year-btn");
    await year.click();
    await focus(year);
    assert.equal(await year.innerText(), "2027");
    console.log("Calendar focus and February");
    const ticket = demo("ticket-tear");
    await center(ticket);
    await drag(ticket.locator(".tt2-stub"), 145);
    await ticket.locator(".tt2-undo:not([inert])").click();
    assert(await ticket.locator(".tt2-stub").isEnabled());
    const hold = demo("hold-to-seal").locator(".hs-btn");
    await center(hold);
    await hold.click({ delay: 100 });
    assert.equal(await hold.getAttribute("aria-pressed"), "false");
    await p.waitForTimeout(480);
    await hold.click({
      delay: Number(await hold.getAttribute("data-hold")) + 230,
    });
    assert.equal(await hold.getAttribute("aria-pressed"), "true");
    console.log("Tear, undo, short and long press");
    const slide = demo("slide-to-unlock");
    await center(slide);
    await drag(
      slide.locator(".stu-thumb"),
      (await slide.locator(".stu-track").boundingBox()).width * 0.93,
    );
    assert.equal(
      await slide.locator(".stu-track").getAttribute("data-done"),
      "true",
    );
    await slide.locator(".stu-reset").click();
    assert(await slide.locator(".stu-reset").isDisabled());
    const drawer = p.locator(".stage-content .ed-open");
    await center(drawer);
    await drawer.click();
    const close = p.locator(".stage-content .ed-close");
    await focus(close);
    await p.keyboard.press("Tab");
    await focus(close);
    await p.keyboard.press("Escape");
    await focus(drawer);
    const menu = demo("tactile-select");
    const trigger = menu.locator(".tsel-trigger");
    await center(menu);
    await trigger.click();
    await p.keyboard.press("End");
    await p.keyboard.press("Enter");
    assert.equal(
      await menu.locator("[role=option]").last().getAttribute("aria-selected"),
      "true",
    );
    await trigger.press("ArrowDown");
    await trigger.press("Escape");
    assert(await menu.locator(".tsel-menu").evaluate((e) => e.inert));
    await focus(trigger);
    console.log("Slider, drawer focus and custom select");
    const frame = demo("frame-stepper");
    await center(frame);
    await frame.locator(".fs-cell").first().click();
    assert(await frame.locator(".fs-bar button").first().isDisabled());
    await p.keyboard.press("ArrowRight");
    await focus(frame.locator(".fs-cell").nth(1));
    const timer = demo("resend-countdown-ring").locator("button");
    await center(timer);
    await timer.click();
    assert(await timer.isDisabled());
    const edit = demo("draft-autosave-pill");
    await center(edit);
    await edit.locator("input").fill("草稿草稿");
    await edit.locator("small.cut", { hasText: "草稿草稿" }).waitFor();
    const seek = demo("page-seek-scrubber");
    await center(seek);
    const slider = seek.locator("[role=slider]");
    await slider.press("Home");
    assert(await seek.locator("button").first().isDisabled());
    await drag(slider, (await slider.boundingBox()).width * 0.55);
    assert.equal(await slider.getAttribute("aria-valuenow"), "24");
    assert(await seek.locator("button").last().isDisabled());
    await slider.press("ArrowLeft");
    assert.equal(await slider.getAttribute("aria-valuenow"), "23");
    const batch = demo("pause-batch-queue");
    await center(batch);
    await batch.locator("button").click();
    await batch
      .locator("section")
      .filter({ hasText: /[1-9]\s*\/\s*12/ })
      .waitFor();
    await batch.locator("button").click();
    const prev = await batch.locator("section").innerText();
    await p.waitForTimeout(940);
    assert.equal(prev, await batch.locator("section").innerText());
    assert.match(prev, /[1-9]\s*\/\s*12/);
    await timer.evaluate(
      (e) =>
        new Promise((ok, fail) => {
          if (!e.disabled) return ok();
          const id = setTimeout(fail, 5300);
          const obs = new MutationObserver(() => {
            if (!e.disabled) {
              clearTimeout(id);
              obs.disconnect();
              ok();
            }
          });
          obs.observe(e, { attributes: true });
        }),
    );
    console.log("Frame, countdown, autosave, seek and pause");
    const citation = demo("reference-copy-chip");
    await center(citation);
    await p
      .locator("#show-reference-copy-chip .guide-button")
      .evaluate((e) => e.click());
    await p.waitForTimeout(200);
    await p
      .locator("#show-reference-copy-chip .guide-preview")
      .waitFor({ state: "detached" });
    assert.deepEqual(await p.evaluate(() => window.saved), []);
    await citation.locator(".action").click();
    assert.deepEqual(await p.evaluate(() => window.saved), [
      await citation.locator("code").innerText(),
    ]);
    await p.evaluate(() => (window.deny = true));
    await citation.locator(".action").click();
    await citation.getByText("请选中文字复制").waitFor();
    // Type immediately during the first frame of the opening transition.
    for (const slug of [
      "note-compose-pad",
      "reply-inline-attach",
      "caret-draft-restore",
    ]) {
      const editor = demo(slug),
        field = editor.locator("input");
      await center(editor);
      const original = await field.inputValue();
      await editor.locator(".link").click();
      await focus(field);
      await p.keyboard.insertText("风");
      await p.keyboard.insertText("云");
      assert.equal(await field.inputValue(), original + "风云", slug);
      assert.equal(
        await field.evaluate((e) => e.selectionStart),
        original.length + 2,
        slug,
      );
      await field.press("Escape");
      await focus(editor.locator(".link"));
    }
    const restore = demo("caret-draft-restore");
    await center(restore);
    const input = restore.locator("input"),
      open = restore.locator(".link");
    await open.click();
    await focus(input);
    await input.fill("窗外的树");
    // Check the starting position before testing restoration.
    assert.equal(await input.evaluate((e) => e.selectionStart), 4);
    for (let step = 0; step < 3; step++) await input.press("ArrowLeft");
    assert.equal(await input.evaluate((e) => e.selectionStart), 1);
    await input.press("Escape");
    await focus(open);
    await open.click();
    assert.equal(await input.evaluate((e) => e.selectionStart), 1);
    await input.press("Enter");
    await focus(open);
    await restore.getByText("窗外的树").waitFor();
    const tags = demo("tag-remainder-pill");
    await center(tags);
    await tags.locator("button").click();
    assert.equal(
      await tags.locator("button").getAttribute("aria-expanded"),
      "true",
    );
    const yearSpan = demo("year-bridge-span");
    await center(yearSpan);
    await yearSpan.locator("button").click();
    assert.equal(
      await yearSpan.locator("[aria-current=date]").innerText(),
      "1",
    );
    assert.equal(await yearSpan.locator(".digits").innerText(), "2027");
    console.log("Clipboard stub, denial, caret, tags and year boundary");
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(320);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await center(menu);
    await trigger.click();
    await menu.locator("[role=option]").first().click();
    assert.equal(await trigger.getAttribute("aria-expanded"), "false");
    assert.equal(
      await trigger.evaluate((e) => getComputedStyle(e).transitionDuration),
      "0s",
    );
    assert.deepEqual(errors, []);
    console.log("Narrow screen and reduced motion");
  } finally {
    await browser.close();
    if (profile) assert(!fs.existsSync(profile));
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
