import { readFile } from "node:fs/promises";
import type { MotionCase } from "./motion-registry";
export async function motionSource(item: MotionCase) {
  const components: Record<string, string> = {
    "vinyl-sleeve": "VinylDemo",
    "photo-fan": "PhotoFanDemo",
    "swiss-red-rail": "SwissRedRailDemo",
  };
  const file =
    item.id.startsWith("F") && /^F[0-9]{3}$/.test(item.id)
      ? "fields/" + item.slug
      : components[item.slug];
  let source = file
    ? await readFile(
        process.cwd() + "/src/components/demos/" + file + ".tsx",
        "utf8",
      )
    : undefined;

  if (source && file?.startsWith("fields/")) {
    if (source.includes('from "../PrintPlate"')) {
      const print = await readFile(
        process.cwd() + "/src/components/demos/PrintPlate.tsx",
        "utf8",
      );
      source =
        source.replace('import { PrintPlate } from "../PrintPlate";', "") +
        "\n" +
        print
          .slice(print.indexOf("export function PrintPlate"))
          .replace("export function", "function");
    }
    const skin = await readFile(
      process.cwd() + "/src/components/demos/fields/field.css",
      "utf8",
    );
    source = source.replace(
      "{/* standalone field skin */}",
      () => "<style>{" + JSON.stringify(skin) + "}</style>",
    );
  }
  return source;
}
