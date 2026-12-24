import { lazy, type ComponentType } from "react";
import type { Props } from "./confirm-dialog";
import catalog from "@/lib/motion-registry/fields.json";
import { galleryFields } from "./gallery";

let archivePromise: Promise<typeof import("./archive")> | undefined;
export function preloadArchive() {
  return (archivePromise ??= import("./archive"));
}

// The initial bundle contains the selected fields. All other previews share
// one lazy chunk so opening a search result does not cause a request per card.
export const fields: Record<string, ComponentType<Props>> = { ...galleryFields };
for (const { slug } of catalog) {
  if (!(slug in galleryFields)) {
    fields[slug] = lazy(async () => ({
      default: (await preloadArchive()).archiveFields[slug],
    }));
  }
}
