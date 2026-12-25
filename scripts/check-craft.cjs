// Exercise the shipped demos, including the isolated preview mounted by Play.
const { chromium } = require("playwright-core"),
  verify = require("./test-profile.cjs"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const base = "http://127.0.0.1:" + (process.env.PORT || 4527);
const idMap = Array.from(
  fs
    .readFileSync("src/lib/motion-registry/studies.ts", "utf8")
    .matchAll(/id:\s*"CRAFT-(\d+)",\s*slug:\s*"([^"]+)"/g),
  (m) => [m[2], Number(m[1])],
);
async function check() {
  const browser = await chromium.launch({ channel: "chrome" });
  let profile;
  try {
    profile = verify();
    const p = await browser.newPage({
      viewport: { width: 1440, height: 3050 },
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      localStorage.setItem("raster-auto-demo", "off");
    });
    await p.goto(base + "/collection", { timeout: 60000 });
    await p.waitForSelector(".stage-content>div");
    const shown = await p
      .locator(".collection article")
      .evaluateAll((list) => list.map((el) => el.id.slice(5)));
    assert.equal(idMap.length, 359);
    assert.equal(shown.length, 359);
    assert.equal(new Set(shown).size, 359);
    assert.deepEqual(shown.slice().sort(), idMap.map((x) => x[0]).sort());
    await p.getByRole("button", { name: "4 列", exact: true }).click();
    await p.waitForTimeout(540);
    await p.evaluate(() => {
      const stats = (window.outcomes = {});
      const track = new MutationObserver((records) => {
        for (const r of records) {
          const parent =
            r.target.nodeType === 1 ? r.target : r.target.parentElement;
          const preview = parent?.closest(".guide-preview");
          if (!preview || parent === preview) continue;
          const slug = preview.closest("article")?.id.slice(5);
          if (!slug) continue;
          const row = stats[slug];
          if (!row) continue;
          if (r.type === "attributes" && r.attributeName === "data-tour-drag")
            continue;
          row.changes++;
          if (r.type === "characterData" || r.type === "childList")
            row.content++;
        }
      });
      track.observe(document.querySelector(".collection"), {
        subtree: true,
        attributes: true,
        characterData: true,
        childList: true,
      });
      for (const ev of [
        "pointerdown",
        "pointerup",
        "click",
        "pointerover",
        "input",
      ])
        document.addEventListener(
          ev,
          (e) => {
            if (!e.target.closest(".guide-preview")) return;
            const s = e.target.closest("article")?.id.slice(5);
            if (stats[s]) stats[s].events.push(ev);
          },
          true,
        );
    });
    const size = 28;
    for (let i = 0; i < shown.length; i += size) {
      const cases = shown.slice(i, i + size);
      await p.evaluate((keys) => {
        const cards = keys.map((k) => document.getElementById("show-" + k));
        const a = cards[0].getBoundingClientRect(),
          b = cards.at(-1).getBoundingClientRect();
        scrollBy({
          top: (a.top + b.bottom - innerHeight) / 2,
          behavior: "instant",
        });
      }, cases);
      await p.waitForTimeout(220);
      await p.evaluate((keys) => {
        for (const k of keys) {
          window.outcomes[k] = { changes: 0, content: 0, events: [] };
          document.querySelector("#show-" + k + " .guide-button").click();
        }
      }, cases);
      await p.waitForTimeout(190);
      const visible = await p.locator(".guide-preview").count();
      await p.waitForFunction(
        () => !document.querySelector(".guide-preview"),
        null,
        { timeout: 19000 },
      );
      console.log(i, visible);
    }
    const outcomes = await p.evaluate(() => window.outcomes);
    const entries = idMap.map(([slug, id]) => ({
      id,
      slug,
      ...outcomes[slug],
    }));
    const unchanged = entries.filter((x) => !x.changes || !x.events.length);
    if (process.argv[2])
      fs.writeFileSync(
        process.argv[2],
        JSON.stringify({ entries, errors }, null, 2),
      );
    console.log(
      "Transitions",
      entries.length - unchanged.length,
      "of",
      entries.length,
      "unchanged",
      unchanged.map((x) => x.id).join(","),
      "errors",
      errors.length,
      errors.slice(0, 3),
    );
    assert.equal(unchanged.length, 0);
    const slots = entries.find((row) => row.slug === "otp-magnetic-slots");
    assert.equal(
      slots.events.filter((e) => e === "input").length,
      6,
      "Six digits must reach the input",
    );

    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    if (profile) assert(!fs.existsSync(profile));
  }
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
