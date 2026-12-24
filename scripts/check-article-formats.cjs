const { chromium } = require("playwright-core"),
  { execSync } = require("child_process"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const prev = execSync("ps ax -o command", { encoding: "utf8" });
  const b = await chromium.launch({ channel: "chrome" });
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
      assert(line.includes("--use-mock-keychain"));
      console.log(dir, "--use-mock-keychain");
    }
    let p = await b.newPage({ viewport: { width: 1366, height: 768 } });
    p.setDefaultTimeout(10000);
    const base =
      process.env.RASTER_URL ||
      "http://127.0.0.1:" + (process.env.PORT || 4527);
    let err = [];
    p.on("pageerror", (e) => err.push(e.message));
    let q = (s) => p.locator(s),
      click = (s) => q(s).first().click(),
      wait = (ms) => p.waitForTimeout(ms);
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 180));
    });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (s) => {
            window.captured = s;
          },
        },
      }),
    );
    const tab = async (n) =>
      p.getByRole("tab", { name: n, exact: true }).click();
    const size = (width, height) => p.setViewportSize({ width, height });
    const log = (...args) => console.log(...args);
    const page = process.env.ARTICLE_URL || base + "/topics/markdown";
    const load = async () => {
      await p.goto(page);
      await q(".paper .native-format").first().waitFor({ state: "attached" });
      await wait(530);
    };
    await load();
    assert.equal(await q(".paper .advisory").count(), 5);
    assert.deepEqual(await q(".paper .footnote-ref a").allTextContents(), [
      "[1]",
      "[1]",
    ]);
    await q(".paper .footnote-ref a").nth(1).click();
    await wait(850);
    await q(".paper .footnote-backref").nth(1).click();
    await wait(880);
    assert.equal(await p.evaluate(() => document.activeElement.id), "fnref1:1");
    await click(".paper .wiki-link");
    await wait(850);
    assert.equal(
      await p.evaluate(() => document.activeElement.id),
      "md-量一量版心",
    );
    await click(".paper .named-code .md-copy");
    assert.match(
      await p.evaluate(() => window.captured),
      /^\.essay \{\n[\s\S]+\}\n$/,
    );
    assert.equal(await q(".paper .marked-code [data-marked=true]").count(), 3);
    await q(".paper .native-format>button").nth(0).click();
    await q(".paper .native-format>button").nth(1).click();
    assert(await q(".paper .native-format .native-format strong").isVisible());
    await q(".paper .zoom-flow").press("Enter");
    assert.equal(
      await q(".paper .zoom-flow").getAttribute("aria-pressed"),
      "true",
    );
    await click(".paper abbr button");
    assert.equal(await q(".abbr-expansion").innerText(), "（每英寸像素数）");
    await size(390, 844);
    await q(".paper .author-note button").press("Enter");
    await wait(380);
    assert(await q(".paper .margin-content").isVisible());
    await q(".paper h2 .section-link").nth(2).click();
    let address = await p.evaluate(() => window.captured);
    assert.equal(decodeURIComponent(new URL(address).hash), "#md-量一量版心");
    await p.goto(address);
    await wait(980);
    assert((await q(".paper h2").nth(2).boundingBox()).y < 140);
    await tab("源码");
    const input = q(".md-editor textarea");
    const test = [
      "## 安装 步骤",
      "## 安装 步骤",
      "转到[[安装 步骤|这里]]，[[不存在的文章]]。",
      "> [!IMPORTANT]\n> **重要**\n>\n> - 一项",
      "^^[独立批注]",
      "<details open>\n<summary>第一层</summary>\n\n```md\n</details>\n^^[原文]\n> [!TIP]\n```\n\n<details><summary>第二层</summary>**内容**</details>\n</details>",
      "较短 $a^2 + b^2$ 与 \\(x^2\\)。",
      "\\[x^2\\]",
      "```tex\nx=1\n```",
      "```math\nx=2\n```",
      '```js title="path/very-very-long-component-name.js" {2,4-9999999}\n/* block\nline */\nconst x=2\nconsole.log(x)\n```',
      '<kbd style="color:red" onclick="notAllowed()">预览</kbd>',
      "<script>bad()</script>",
      "<button>按钮</button>",
      '<input type="text">',
      "<iframe></iframe>",
      "$5 USD，说明文字。这里是正常中文 $。",
      "长公式 $" + Array(100).fill("a").join("+") + "$",
    ].join("\n\n");
    await input.fill(test);
    await wait(440);
    assert.equal(await q(".paper .author-note").count(), 1);
    assert.equal(await q(".paper .advisory").count(), 1);
    assert.equal(await q(".paper .advisory li").innerText(), "一项");
    assert.equal(await q(".paper .native-format").count(), 2);
    assert.equal(await q(".paper .math-inline").count(), 3);
    assert.equal(await q(".paper .equation .katex").count(), 3);
    assert.equal(await q(".paper .marked-code [data-marked=true]").count(), 2);
    assert.equal(
      await q(
        ".paper [onclick],.paper iframe,.paper input,.paper script,.paper kbd[style]",
      ).count(),
      0,
    );
    assert.equal(
      await q(".paper .wiki-link").getAttribute("href"),
      "#md-安装-步骤",
    );
    assert.equal(
      await q(".paper .wiki-missing").innerText(),
      "[[不存在的文章]]",
    );
    assert.deepEqual(
      await q(".paper h2").evaluateAll((a) => a.map((n) => n.id)),
      ["md-安装-步骤", "md-安装-步骤-2"],
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      0,
    );
    await p.reload();
    await wait(550);
    await tab("源码");
    assert.equal(await input.inputValue(), test);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await size(820, 800);
    await p.goto(page + "#study-43");
    await q(".example .author-note").waitFor();
    assert.equal(
      await q(".example").evaluate(
        (el) =>
          el
            .getAnimations({ subtree: true })
            .filter((a) => a.animationName?.startsWith("raster-")).length,
      ),
      0,
    );
    await q(".example .author-note button").press("Enter");
    assert.equal(
      await q(".example .author-note button").getAttribute("aria-expanded"),
      "true",
    );
    log(
      "Rendering, cross-references, annotated code, nested details, math, clipboard capture, mobile and reload OK",
    );
    assert.deepEqual(err, []);

    log(
      "errors",
      err.map((e) => e.slice(0, 160)),
    );
  } finally {
    await b.close();
    if (dir) assert(!fs.existsSync(dir));
  }
})();
