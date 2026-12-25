// Exercise the public gallery with real input, independently of its auto demos.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict"),
  fs = require("node:fs");
const verify = require("./test-profile.cjs");
const ids = Object.keys(require("../src/lib/motion-registry/files.json"));
const origin = "http://127.0.0.1:" + (process.env.PORT || 4527);
async function run() {
  const browser = await chromium.launch({ channel: "chrome" });
  let profile;
  try {
    profile = verify();
    const page = await browser.newPage({
      viewport: { width: 1366, height: 900 },
    });
    page.setDefaultTimeout(4800);
    const errors = [],
      failed = [],
      seen = new Set();
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() =>
      localStorage.setItem("raster-auto-demo", "off"),
    );
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          async writeText(value) {
            if (window.refuse) throw Error("Denied");
            window.written = value;
          },
        },
      });
    });
    await page.goto(origin + "/collection", { timeout: 40000 });
    await page.waitForFunction(
      () =>
        document.querySelectorAll("article .stage-content>[data-wave]")
          .length === 100,
      null,
      { timeout: 28000 },
    );
    const demo = (n) =>
      page.locator("#show-" + ids[n - 1] + " .stage-content>[data-wave]");
    const pause = (n) => page.waitForTimeout(n);
    const drag = async (el, x, y, toX, toY) => {
      const b = await el.boundingBox();
      assert(b && b.width && b.height);
      await page.mouse.move(b.x + b.width * x, b.y + b.height * y);
      await page.mouse.down();
      try {
        await page.mouse.move(b.x + b.width * toX, b.y + b.height * toY, {
          steps: 9,
        });
      } finally {
        await page.mouse.up();
      }
      await pause(50);
    };
    const attr = async (el, key, expected) =>
      assert.equal(
        await el.getAttribute(key),
        String(expected),
        key + " " + (await el.getAttribute("class")),
      );
    const value = (el, v) => attr(el, "aria-valuenow", v);
    const pressed = (el, v = true) => attr(el, "aria-pressed", v);
    const focused = async (el) =>
      assert(await el.evaluate((e) => document.activeElement === e));
    async function check(n, fn) {
      const root = demo(n),
        find = (sel, i = 0) => root.locator(sel).nth(i);
      try {
        await root.evaluate((e) =>
          e.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await pause(120);
        // Invisible folded surfaces and adjacent tabs must never intercept a press.
        const blocked = await root.evaluate((el) =>
          [...el.querySelectorAll("button:not(:disabled)")].flatMap((e) => {
            const b = e.getBoundingClientRect();
            const at = document.elementFromPoint(
              b.x + b.width / 2,
              b.y + b.height / 2,
            );
            return e.contains(at) ? [] : [e.className];
          }),
        );
        assert.deepEqual(blocked, []);
        await fn(find, root);
        seen.add(n);
      } catch (e) {
        failed.push(n);
        console.error(n, ids[n - 1], e.message.slice(0, 280));
      }
    }
    const pick = (n, selector, index = 0) =>
      check(n, async (f) => {
        const button = f(selector, index);
        await button.click();
        await pressed(button);
      });
    await check(240, async (f) => {
      await drag(f(".snf-book"), 0.8, 0.4, 0.22, 0.4);
      assert.match(await f(".snf-idx").innerText(), /^02/);
    });
    await check(241, async (f) => {
      await f(".wsp-btn").click();
      await f(".wsp-wax.is-on").waitFor();
    });
    await check(242, async (f) => {
      await f(".pld-btn").click();
      await attr(f(".pld-btn"), "aria-busy", true);
      await f(".pld-art.is-clear").waitFor();
    });
    await check(243, async (f) => {
      const note = f(".snc-note"),
        first = await note.innerText();
      await drag(f(".snc-curl"), 0.6, 0.65, -1, -1);
      await pause(890);
      assert.notEqual(await note.innerText(), first);
    });
    await check(244, async (f) => {
      const tab = f(".ftd-tab", 1),
        front = f(".ftd-front");
      await front.click();
      assert(await tab.isDisabled());
      await front.click();
      await tab.press("Enter");
      await pressed(tab);
    });
    await pick(245, ".cbc-clip");
    await check(246, async (f) => {
      const day = f(".rsi-wheel", 1),
        clear = f(".rsi-wheel", 2);
      assert(await clear.isDisabled());
      await day.press("ArrowUp");
      await f(".rsi-btn").click();
      await f(".rsi-mark:not(.is-empty)").waitFor();
      await clear.click();
      assert(await clear.isDisabled());
    });
    await pick(247, ".ocu-btn", 2);
    await check(248, async (f) => {
      await f(".psc-btn").click();
      await f(".psc-doc.is-gone").waitFor({ state: "attached" });
      await f(".psc-btn").click();
      await f(".psc-doc:not(.is-gone)").waitFor();
    });
    await check(249, async (f) => {
      const b = f(".brp-ribbon");
      await drag(b, 0.5, 0.6, 0.5, 1.45);
      await pressed(b);
    });
    await check(250, async (f) => {
      const b = f(".vcm-body");
      await drag(b, 0.42, 0.5, 0.85, 0.5);
      assert(Number(await b.getAttribute("aria-valuenow")) > 70);
      await b.press("Home");
      await value(b, 5);
      await b.press("End");
      await value(b, 95);
    });
    await check(251, async (f) => {
      await f(".mtp-control").press("End");
      await value(f(".mtp-control"), 160);
      await f(".mtp-btn").click();
      await attr(f(".mtp-body"), "data-running", true);
      await f(".mtp-btn").click();
    });
    await check(252, async (f) => {
      await f(".cld-wheel", 2).press("ArrowUp");
      await f(".cld-shackle.is-open").waitFor();
    });
    await pick(253, ".cai-btn", 4);
    await check(254, async (f) => {
      const start = f(".chs-btn"),
        reset = f(".chs-btn", 1);
      await start.click();
      await pause(250);
      await start.click();
      await pressed(start, false);
      await reset.click();
      assert(await reset.isDisabled());
    });
    await check(255, async (f) => {
      const rail = f(".slb-control");
      await rail.press("End");
      await value(rail, 16);
      await rail.press("ArrowLeft");
      await value(rail, 15.5);
    });
    await check(256, async (f) => {
      const needle = f(".cno-dial");
      await drag(needle, 0.5, 0.1, 0.9, 0.5);
      const degrees = Number(await needle.getAttribute("aria-valuenow"));
      assert(Math.abs(degrees - 90) < 3);
      await needle.press("End");
      await needle.press("Shift+ArrowRight");
      await value(needle, 0);
    });
    await pick(257, ".ssw-btn", 3);
    await check(258, async (f) => {
      const el = f(".rule-rule");
      await el.press("End");
      await value(el, 5);
      await pause(700);
      const a = await f(".rule-cursor").boundingBox(),
        b = await f(".rule-slide .rule-cell", 4).boundingBox();
      assert(Math.abs(a.x + a.width / 2 - b.x - b.width / 2) < 1);
    });
    await check(259, async (f) => {
      const b = f(".bnt-tap");
      assert(await b.isDisabled());
      await f(".bnt-btn", 2).click();
      assert(await b.isEnabled());
      await b.click();
      assert(await b.isDisabled());
    });
    await check(260, async (f) => {
      const angle = () =>
        f(".ctd-reel").evaluate((e) => getComputedStyle(e).transform);
      await f(".ctd-key").click();
      const a = await angle();
      await pause(230);
      assert.notEqual(await angle(), a);
      await f(".ctd-key", 2).click();
      await pause(100);
      const b = await angle();
      await pause(150);
      assert.equal(await angle(), b);
    });
    await check(261, async (f) => {
      const rail = f(".mfb-track");
      await drag(rail, 0.5, 0.25, 0.5, 0.8);
      assert(Number(await rail.getAttribute("aria-valuenow")) <= 22);
      await rail.press("End");
      await value(rail, 100);
    });
    await check(262, async (f) => {
      await drag(f(".spc-bay"), 0.5, 0.8, 0.8, 0.8);
      await pressed(f(".spc-btn", 2));
    });
    await check(263, async (f) => {
      await f(".fsa-btn").click();
      assert.match(await f(".fsa-frame[data-current=true]").innerText(), /35/);
    });
    await check(264, async (f) => {
      const band = f(".eqc-band", 1);
      await band.press("Home");
      await value(band, 0);
      await band.press("ArrowUp");
      await value(band, 1);
    });
    await check(265, async (f) => {
      const slide = f(".psc2-window"),
        before = await slide.innerText();
      await f(".psc2-btn").click();
      await pause(650);
      assert.notEqual(before, await slide.innerText());
    });
    await pick(266, ".tta-btn");
    await check(267, async (f) => {
      const label = f(".dlp-lbl"),
        before = await label.innerText();
      await drag(f(".dlp-pull"), 0.5, 0.6, 0.5, 1.25);
      assert.notEqual(before, await label.innerText());
    });
    await check(268, async (f) => {
      const lens = f(".lrs-lens"),
        before = (await lens.boundingBox()).x;
      await f(".lrs-poster").press("ArrowLeft");
      assert((await lens.boundingBox()).x < before);
    });
    await check(269, async (f) => {
      await f(".ccs-btn").click();
      await pause(850);
      assert.equal(await f(".ccs-num", 1).innerText(), "05");
    });
    await check(270, async (f) => {
      await f(".ccf-btn").click();
      await attr(f(".ccf-back"), "aria-hidden", false);
    });
    await check(271, async (f, root) => {
      const el = f(".oms-entry");
      await el.click();
      await focused(el);
      await el.pressSequentially("4a82");
      assert.equal(await el.inputValue(), "482");
      await el.fill("９ ８－７６５４３");
      assert.equal(await el.inputValue(), "987654");
      assert.equal(await root.locator(".oms-slot.is-on").count(), 6);
      await el.press("Backspace");
      assert.equal(await el.inputValue(), "98765");
      await f(".oms-btn").click();
      assert.equal(await el.inputValue(), "");
    });
    await check(272, async (f) => {
      const lo = f(".rph-limit"),
        hi = f(".rph-limit", 1);
      await drag(lo, 0.18, 0.5, 0.91, 0.5);
      await value(lo, 7);
      await hi.press("Home");
      await value(hi, 8);
      await lo.press("Home");
      await value(lo, 0);
    });
    await check(273, async (f) => {
      const h = f(".twd-col"),
        m = f(".twd-col", 1);
      await h.press("End");
      await value(h, 23);
      await h.press("ArrowUp");
      await value(h, 0);
      await m.press("Home");
      await m.press("ArrowDown");
      await value(m, 45);
      await drag(m, 0.5, 0.63, 0.5, 0.32);
      await value(m, 0);
    });
    await pick(274, ".cwl-dot", 4);
    await check(275, async (f) => {
      const star = f(".srb-star", 1);
      await star.hover();
      await pressed(f(".srb-star", 3));
      await star.click();
      await pressed(star);
    });
    await check(276, async (f) => {
      const like = f(".erd-btn");
      await like.click();
      await like.click();
      assert.match(await like.innerText(), /14/);
    });
    await check(277, async (f) => {
      const more = f(".tcc-chip.more");
      await more.press("Enter");
      await attr(more, "aria-expanded", true);
      await focused(more);
      await f(".tcc-chip").press("Enter");
      await focused(f(".tcc-chip"));
      await pressed(f(".tcc-add"), false);
    });
    await check(278, async (f) => {
      const b = f(".vmh-pill");
      await b.hover();
      await page.mouse.down();
      try {
        await pause(410);
        await pressed(b);
      } finally {
        await page.mouse.up();
      }
      await pressed(b, false);
      await b.press("Space");
      await pressed(b);
      await b.press("Space");
      await pressed(b, false);
    });
    await check(279, async (f, root) => {
      const pad = f(".sip-line svg"),
        clear = f(".wave-key");
      await clear.click();
      assert(await clear.isDisabled());
      await drag(pad, 0.15, 0.85, 0.9, 0.27);
      const stroke = await f(".sip-path").getAttribute("d");
      assert(stroke.includes("L"));
      await f(".sip-btn").click();
      await attr(f(".sip-path"), "d", stroke);
      await clear.click();
      assert.equal(await root.locator(".sip-path").count(), 0);
    });
    await pick(280, ".dim-btn", 2);
    await check(281, async (f) => {
      const a = f(".rpm-item"),
        core = f(".rpm-core");
      await a.press("ArrowRight");
      await focused(f(".rpm-item", 1));
      await page.keyboard.press("Escape");
      await focused(core);
      assert(await a.isDisabled());
      await core.press("Enter");
      await focused(a);
      await page.keyboard.press("Enter");
      await focused(core);
      await attr(core, "aria-expanded", false);
    });
    await pick(282, ".foldtile-tile", 3);
    await check(283, async (f) => {
      const b = f(".fct-row");
      await b.press("End");
      await focused(f(".fct-row", 6));
      await page.keyboard.press("Enter");
      await attr(f(".fct-row", 6), "aria-current", "location");
    });
    await check(284, async (f) => {
      const el = f(".kcl-card");
      await drag(el, 0.5, 0.5, 1.72, 0.5);
      await pressed(el);
      await pause(650);
      await drag(el, 0.5, 0.5, -0.75, 0.5);
      await pressed(el, false);
    });
    await check(285, async (f) => {
      await f(".sfb-btn").click();
      await attr(f(".sfb-board"), "aria-label", "BASEL");
    });
    await check(286, async (f) => {
      const glass = f(".hst-glass");
      await f(".hst-btn").click();
      await attr(glass, "data-phase", "turn");
      await f('.hst-glass[data-phase="run"]').waitFor();
      const before = await f("polygon").getAttribute("points");
      await pause(520);
      assert.notEqual(await f("polygon").getAttribute("points"), before);
      await f('.hst-glass[data-phase="idle"]').waitFor({ timeout: 6500 });
    });
    await check(287, async (f) => {
      const cell = f(".bcl-body");
      await cell.press("Home");
      await value(cell, 0);
      await cell.press("End");
      await value(cell, 100);
    });
    await pick(288, ".wsw-btn", 1);
    await pick(289, ".packbag-btn");
    // Third batch. Assert observable results, including cancellation and limits.
    await check(290, async (f) => {
      const plan = f(".blueplan");
      await drag(plan, 0.8, 0.6, 0.18, 0.6);
      await pressed(plan, false);
      await plan.press("Enter");
      await pressed(plan);
    });
    await pick(291, ".typeproof");
    await check(292, async (f) => {
      const swatch = f(".inkstrip", 4);
      await swatch.click();
      await pressed(swatch);
      await f(".wave-key").click();
      assert(await f(".inkstrip", 0).isDisabled());
      await f(".wave-key").click();
      assert(await f(".inkstrip", 0).isEnabled());
    });
    await check(293, async (f) => {
      const a = f(".arcboard");
      await a.press("Home");
      await value(a, 0);
      await f(".wave-key").click();
      await value(a, 360);
    });
    await check(294, async (f) => {
      await drag(f(".trimknife"), 0.5, 0.3, 0.5, 0.91);
      await attr(f(".trimbed"), "data-cut", true);
    });
    await check(295, async (f) => {
      await f(".wave-key").click();
      await value(f(".regproof"), 0);
      await f(".regproof").press("ArrowRight");
      await value(f(".regproof"), 1);
    });
    await pick(296, ".typebook", 3);
    await check(297, async (f) => {
      await drag(f(".wave-scale"), 0.6, 0.5, 0.25, 0.5);
      assert(
        Math.abs(
          20 - Number(await f(".wave-scale").getAttribute("aria-valuenow")),
        ) < 2,
      );
    });
    await check(298, async (f) => {
      await f(".scaleproof").press("End");
      await pressed(f(".wave-key", 2));
    });
    await check(299, async (f) => {
      const b = f(".perfbook button");
      await b.click();
      await pressed(b);
      await f(".wave-key").click();
      await pressed(b, false);
    });
    await check(300, async (f) => {
      await f(".rockplate").press("Space");
      await attr(f(".rockplate"), "aria-checked", false);
    });
    await check(301, async (f) => {
      await f(".dipslot", 1).press("ArrowUp");
      assert.match(await f("output").innerText(), /1110.*14/);
    });
    await check(302, async (f) => {
      const k = f(".toothwheel");
      await k.press("ArrowLeft");
      await value(k, 1);
      await k.press("Space");
      await value(k, 2);
    });
    await pick(303, ".latchkey");
    await check(304, async (f) => {
      await f(".wave-key", 3).click();
      await value(f(".meterproof"), 3);
    });
    await check(305, async (f) => {
      const job = f(".jogwell");
      await drag(job, 0.2, 0.51, 0.81, 0.51);
      assert(Number(await job.getAttribute("aria-valuenow")) > 24);
      await job.press("Home");
      await value(job, 0);
      assert(await f(".wave-key").isDisabled());
    });
    await check(306, async (f) => {
      const knob = f(".stickwell span");
      const { x } = await knob.boundingBox();
      await knob.hover();
      await page.mouse.down();
      try {
        await page.mouse.move(x + 140, (await knob.boundingBox()).y + 12, {
          steps: 5,
        });
        assert((await knob.boundingBox()).x > x + 5);
      } finally {
        await page.mouse.up();
      }
      await pause(550);
      assert(Math.abs((await knob.boundingBox()).x - x) < 1);
    });
    await check(307, async (f) => {
      await f(".wave-key", 1).click();
      assert.match(await f("output").innerText(), /D F A/);
      await f(".chordbed button").click();
      await pressed(f(".chordbed button"));
    });
    await check(308, async (f) => {
      const knob = f(".heatdial");
      await drag(knob, 0.15, 0.52, 0.9, 0.5);
      assert(Number(await knob.getAttribute("aria-valuenow")) >= 26);
      await knob.press("End");
      await value(knob, 30);
      assert(await f(".wave-key", 1).isDisabled());
    });
    await check(309, async (f) => {
      const k = f(".guardkey"),
        cover = f(".guardlid");
      assert(await k.isDisabled());
      await cover.click();
      await k.click();
      await pressed(k);
      await k.press("Escape");
      await focused(cover);
      assert(await k.isDisabled());
      await pressed(k, false);
    });
    await check(310, async (f) => {
      const b = f(".copyshape");
      await b.click();
      await pause(110);
      assert.equal(
        await page.evaluate(() => window.written),
        await f(".copysample").textContent(),
      );
      await page.evaluate(() => (window.refuse = true));
      await b.click();
      await pause(110);
      assert.equal(
        await page.evaluate(() => getSelection().toString()),
        await f(".copysample").textContent(),
      );
      assert.match(await b.innerText(), /手动|manually/);
    });
    await pick(311, ".heartkey");
    await check(312, async (f) => {
      const clear = f(".wave-key");
      await clear.click();
      assert(await clear.isDisabled());
      await f(".wave-key", 1).click();
      assert.equal(await f(".inboxmark b").innerText(), "1");
    });
    await check(313, async (f, root) => {
      const trigger = f(".findtrigger"),
        input = f(".findentry");
      await trigger.click();
      await focused(input);
      await input.fill("动效");
      assert.equal(await root.locator("[role=option]").count(), 2);
      await input.press("ArrowDown");
      await input.press("Enter");
      await focused(trigger);
      assert.match(await trigger.innerText(), /图表/);
      await trigger.click();
      await input.press("Escape");
      await focused(trigger);
      await attr(trigger, "aria-expanded", false);
    });
    await check(314, async (f) => {
      const b = f(".memberfan");
      await b.press("Enter");
      await attr(b, "aria-expanded", true);
    });
    await check(315, async (f) => {
      const a = f(".wave-key"),
        b = f(".wave-key", 1),
        r = f(".progressdemo");
      await a.click();
      await pause(480);
      await a.click();
      const v = await r.getAttribute("aria-valuenow");
      assert(+v > 0);
      await pause(150);
      await value(r, v);
      await b.click();
      await value(r, 0);
      assert(await b.isDisabled());
    });
    await check(316, async (f) => {
      await f(".wave-key", 1).click();
      assert.match(await f(".billnum").innerText(), /\$20/);
      assert.match(await f("output").innerText(), /240/);
    });
    await check(317, async (f) => {
      await f(".solar").click();
      await attr(f(".solar"), "aria-checked", true);
    });
    await check(318, async (f) => {
      await f(".chime").click();
      await f(".wave-key").click();
      assert.match(await f(".wave-key").innerText(), /2/);
    });
    await check(319, async (f) => {
      const [file] = await Promise.all([
        page.waitForEvent("download"),
        f(".filetray").click(),
      ]);
      assert.equal(file.suggestedFilename(), "raster-motion.txt");
      assert.match(
        fs.readFileSync(await file.path(), "utf8"),
        /transition: transform/,
      );
      await file.delete();
    });
    await check(320, async (f) => {
      const b = f(".minifan");
      await drag(b, 0.8, 0.5, 0.25, 0.5);
      await attr(b, "aria-expanded", false);
    });
    await check(321, async (f) => {
      const handle = f(".snaphold");
      await drag(handle, 0.5, 0.4, 0.5, -1.6);
      await value(handle, 2);
      await handle.press("Home");
      await value(handle, 0);
    });
    await check(322, async (f) => {
      const a = f(".probelayer");
      await drag(a, 0.8, 0.66, 0.05, 0.65);
      await value(a, 0);
      await a.press("End");
      assert.match(await f("output").innerText(), /69/);
    });
    await check(323, async (f) => {
      await f(".ringkey button", 2).click();
      assert.equal(await f("output").innerText(), "25%");
    });
    await check(324, async (f) => {
      const b = f(".heatwave button");
      await b.click();
      await b.press("ArrowDown");
      await focused(f(".heatwave button", 7));
      await pressed(f(".heatwave button", 7));
    });
    await check(325, async (f) => {
      const b = f(".milestones button", 3);
      await b.press("Enter");
      await attr(b, "aria-current", "step");
    });
    await check(326, async (f) => {
      const b = f(".splitview");
      await b.press("End");
      await value(b, 100);
      await b.press("ArrowLeft");
      await value(b, 99);
      assert.match(await b.innerText(), /B/);
    });
    await check(327, async (f, root) => {
      await f(".wave-key", 2).click();
      assert.equal(
        await root.locator(".offsetmosaic i[aria-hidden=false]").count(),
        2,
      );
      await f(".wave-key").click();
      assert.equal(
        await root.locator(".offsetmosaic i[aria-hidden=false]").count(),
        7,
      );
    });
    await check(328, async (f) => {
      const view = f(".shapeview");
      await view.press("ArrowLeft");
      await pressed(f(".shapeindex button", 3));
      await drag(view, 0.82, 0.5, 0.14, 0.5);
      await pressed(f(".shapeindex button", 0));
    });
    await check(329, async (f) => {
      const b = f(".tiptrack button", 2);
      await b.focus();
      const hint = f("[role=tooltip]");
      await attr(b, "aria-describedby", await hint.getAttribute("id"));
      await b.press("Escape");
      await attr(hint, "aria-hidden", true);
    });
    await check(330, async (f) => {
      const left = f(".impactset span"),
        right = f(".impactset span", 4);
      await f(".impactset").click();
      await pause(365);
      assert(
        Math.abs(
          await right.evaluate(
            (el) => new DOMMatrix(getComputedStyle(el).transform).b,
          ),
        ) > 0.05,
      );
      assert.equal(
        await left.evaluate(
          (el) => new DOMMatrix(getComputedStyle(el).transform).b,
        ),
        0,
      );
    });
    await check(331, async (f) => {
      const b = f(".pondtouch"),
        box = await b.boundingBox();
      await b.click({ position: { x: 0.3 * box.width, y: 0.4 * box.height } });
      const point = await f(".pondtouch span").boundingBox();
      assert(Math.abs(point.x - box.x - 0.3 * box.width) < 2);
    });
    await check(332, async (f) => {
      await f(".floorpad button", 5).click();
      await pause(405);
      assert.notEqual(
        await f(".floorwin [aria-hidden=false]").innerText(),
        "05",
      );
      await f(".floorpad button", 0).click();
      await pause(1600);
      assert.equal(await f(".floorwin [aria-hidden=false]").innerText(), "B1");
    });
    await pick(333, ".lampbank button");
    await check(334, async (f) => {
      const pad = f(".azpad");
      await pad.press("ArrowRight");
      assert.match(await f("output").innerText(), /18°/);
      await pad.press("Home");
      assert.doesNotMatch(await f("output").innerText(), /18°/);
    });
    await check(335, async (f) => {
      const b = f(".clipfield");
      await drag(b, 0.19, 0.5, 0.7, 0.5);
      await pressed(b);
    });
    await pick(336, ".chainrow");
    await check(337, async (f) => {
      const beads = f(".countbar");
      await drag(beads, 0.16, 0.5, 0.7, 0.5);
      await value(beads, 4);
      await beads.press("End");
      await value(beads, 5);
      assert(await f(".wave-key", 1).isDisabled());
    });
    await check(338, async (f) => {
      const b = f(".spectrum");
      await b.click();
      await pressed(b, false);
    });
    await check(339, async (f) => {
      await f(".wave-key").click();
      await attr(f(".airmail"), "data-flight", "flying");
      await f('.airmail[data-flight="arrived"]').waitFor();
    });
    console.log("Direct interaction", seen.size, "of 100", failed);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 375, height: 780 });
    await pause(550);
    const issues = await page
      .locator("article .stage-content>[data-wave]")
      .evaluateAll((roots) =>
        roots.flatMap((root) => {
          const b = root.getBoundingClientRect(),
            errors = [];
          if (!b.width || b.width > innerWidth) errors.push("width");
          const active = root
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === "running");
          if (active.length) errors.push("motion");
          for (const el of root.querySelectorAll(
            'button,[tabindex="0"],input',
          )) {
            if (el.closest("[inert],[aria-hidden=true]")) continue;
            const box = el.getBoundingClientRect();
            if (
              !box.width ||
              !box.height ||
              box.left < b.left - 1 ||
              box.right > b.right + 1 ||
              box.top < b.top - 1 ||
              box.bottom > b.bottom + 1
            )
              errors.push(el.className);
          }
          return errors.length ? [[root.dataset.craft, errors]] : [];
        }),
      );
    console.log(
      "375px, reduced motion",
      JSON.stringify(issues),
      errors.slice(0, 3),
    );
    assert.deepEqual(failed, []);
    assert.deepEqual(errors, []);
    assert.deepEqual(issues, []);
  } finally {
    await browser.close();
    if (profile) assert(!fs.existsSync(profile));
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
