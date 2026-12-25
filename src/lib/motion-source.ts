import { readFile } from "node:fs/promises";
import type { MotionCase } from "./motion-registry";
import files from "./motion-registry/files.json";

// Copy and download use the same manifest. Include the small shared style
// sheet so each exported component still works outside the gallery.
export async function motionSource(item: MotionCase) {
  const file = files[item.slug as keyof typeof files];
  if (!file) return undefined;
  const root = process.cwd() + "/src/components/demos/";
  const [source, skin] = await Promise.all([
    readFile(root + file + ".tsx", "utf8"),
    readFile(root + "craft.css", "utf8"),
  ]);
  const shared = skin.split("/* Extended studies */")[0];
  const instruments = source.includes('data-wave="3"')
    ? await readFile(root + "instruments.css", "utf8")
    : "";
  const css = source.includes("data-wave")
    ? shared + (await readFile(root + "wave.css", "utf8")) + instruments
    : source.includes("data-sample")
      ? skin
      : shared;
  const declaration = "export function " + file + "(";
  if (!source.includes(declaration))
    throw new Error("Unexpected component export for " + file);
  let body = source.replace(declaration, "function PreviewDemo(");
  // Inline the same pointer and keyboard helpers used in the gallery.
  const helpers = body.match(/import\s*\{([^}]+)\}\s*from "\.\/wave-input";/);
  if (helpers) {
    const utility = await readFile(root + "wave-input.ts", "utf8");
    const functions = utility.split(/(?=^export function )/m).slice(1);
    const names = helpers[1]
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean);
    const selected = names.map((name) => {
      const fn = functions.find((v) =>
        v.startsWith("export function " + name + "("),
      );
      if (!fn) throw new Error("Missing interaction helper " + name);
      return fn.slice(7, fn.lastIndexOf("}") + 1);
    });
    body =
      body.replace(helpers[0], "").trimEnd() + "\n\n" + selected.join("\n\n");
  }
  return (
    body.trimEnd() +
    `

// Keep container units relative to this preview, even in a narrow host.
export function ${file}(props: React.ComponentProps<typeof PreviewDemo>) {
  return (
    <div style={{containerType:"inline-size", width:"100%"}}>
      <style>{\`${css}\`}</style>
      <PreviewDemo {...props} />
    </div>
  );
}
`
  );
}
