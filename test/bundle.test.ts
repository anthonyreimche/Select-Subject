// Checks on dist/, the files Safelight loads. Safelight imports dist/index.js
// as it is, without an import map, so it must not import anything at runtime;
// the model and its runtime are Safelight's own (api.imageModels).

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// Not `new URL("../dist/index.js", import.meta.url)`: Vite recognizes that
// exact pattern as an asset import and rewrites it against the test
// environment's http://localhost location instead of the real file.
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const BUNDLE = join(DIST, "index.js");

describe("built bundle (run `npm run build` first)", () => {
  it("exists", () => {
    expect(existsSync(BUNDLE)).toBe(true);
  });

  it("imports nothing", () => {
    const src = readFileSync(BUNDLE, "utf8");
    expect(/^\s*import\s/m.test(src)).toBe(false);
    expect(src.match(/\bimport\s*\(/g)).toBeNull();
  });

  it("never imports React: the host passes it in", () => {
    const src = readFileSync(BUNDLE, "utf8");
    expect(/from\s*["']react(-dom)?(\/[^"']*)?["']/.test(src)).toBe(false);
    expect(src.includes("jsx-runtime")).toBe(false);
  });

  it("never reads import.meta: it is undefined in an installed extension", () => {
    expect(readFileSync(BUNDLE, "utf8").includes("import.meta")).toBe(false);
  });

  it("ships no runtime or worker of its own: Safelight runs the model", () => {
    expect(readdirSync(DIST).sort()).toEqual(["index.js", "index.js.map"]);
    expect(readFileSync(BUNDLE, "utf8")).not.toMatch(/onnxruntime|new Worker/);
  });
});
