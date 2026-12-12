// Select Subject in the interface's language (Safelight 3.2.11, #326). All it
// shows is its kind's label in Masking, which Safelight translates under the
// English from this extension's locale files; the component's panel is
// Safelight's own. Every locale file translates every key it registers.

import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import type { ImageModelsAPI, ModelMaskKind } from "../src/safelight";
import { activate, deactivate } from "../src/index";
import manifest from "../safelight.json";

const LOCALES = resolve(__dirname, "../locales");
const locale = (code: string): Record<string, string> =>
  JSON.parse(readFileSync(resolve(LOCALES, `${code}.json`), "utf8"));

/** Every key Select Subject shows: its name and the labels it registers. */
function shownKeys(): Set<string> {
  const kinds: ModelMaskKind[] = [];
  const unused = () => Promise.reject(new Error("not used by this extension"));
  const imageModels: ImageModelsAPI = {
    registerMaskKind: (kind) => {
      kinds.push(kind);
      return () => {};
    },
    photoMask: unused,
    shapeMask: unused,
  };
  activate({ imageModels });
  deactivate();
  return new Set([manifest.name, ...kinds.map((k) => k.label)]);
}

describe("Select Subject in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, and nothing else", () => {
    const keys = [...shownKeys()].sort();
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(Object.keys(table).sort(), code).toEqual(keys);
      for (const k of keys) expect(table[k], `${code} ${k}`).not.toBe(k);
    }
  });
});
