// Check the production responses and the parameter substitutions used by Copy.
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const ts = require("typescript");
const files = require("../src/lib/motion-registry/files.json");
const base = "http://127.0.0.1:" + (process.env.PORT || 4527);
function registry() {
  const src = fs.readFileSync(
    path.join(__dirname, "../src/lib/motion-registry/studies.ts"),
    "utf8",
  );
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raster-export-check-"));
  try {
    const name = path.join(dir, "studies.cjs");
    fs.writeFileSync(
      name,
      ts.transpileModule(src, {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      }).outputText,
    );
    return Object.values(require(name)).filter((item) => item.slug);
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}
async function check() {
  const items = registry();
  assert.equal(items.length, 373);
  const sources = new Map();
  for (let i = 0; i < items.length; i += 10)
    await Promise.all(
      items.slice(i, i + 10).map(async (item) => {
        const slug = item.slug;
        const res = await fetch(base + "/source/" + slug);
        assert(res.ok, slug);
        const { source } = await res.json();
        const file = files[slug];
        assert(source.includes("export function " + file + "("), slug);
        assert(source.includes("--settle:"), slug);
        const sceneId = item.scenes.at(-1).id;
        const params = Object.fromEntries(
          item.params.map((p) => [p.key, p.defaultValue]),
        );
        params.duration = 427;
        const code = item.buildCode({ source, lang: "en", params, sceneId });
        assert(
          code.includes('lang = "en"') &&
            code.includes('sceneId = "' + sceneId + '"') &&
            code.includes("duration = 427"),
          slug,
        );
        assert.equal(
          code.replace(/function PreviewDemo\(\{[^}]*\}/, ""),
          source.replace(/function PreviewDemo\(\{[^}]*\}/, ""),
          slug,
        );
        sources.set(path.resolve(file + ".tsx"), code);
      }),
    );
  assert.equal(sources.size, 373);
  const options = {
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    esModuleInterop: true,
    target: ts.ScriptTarget.ES2022,
  };
  const host = ts.createCompilerHost(options),
    read = host.readFile;
  host.readFile = (f) => sources.get(f) ?? read(f);
  const program = ts.createProgram([...sources.keys()], options, host);
  const errors = ts.getPreEmitDiagnostics(program);
  if (errors.length)
    throw Error(ts.formatDiagnostics(errors.slice(0, 10), host));
  console.log(
    "Verified",
    sources.size,
    "independent TSX exports with scene and timing changes",
  );
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
