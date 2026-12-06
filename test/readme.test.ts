// The README is the extension's page in the store: it names every control the
// panel shows, and no other program.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../safelight.json";
import { KIND } from "../src/kind";

const readme = readFileSync(resolve(__dirname, "../README.md"), "utf8");
const howTo = readme.split("## How to use it")[1]?.split("## Things to know")[0] ?? "";
const body = readme.split("## Credits and licence")[0];

describe("the README", () => {
  it("names every control the panel shows", () => {
    for (const control of [KIND.label, "Download model", "Edge", "Feather"]) expect(howTo, control).toContain(`**${control}**`);
  });

  it("names no other photo program or model project outside its credits, nor does the manifest", () => {
    for (const text of [body, manifest.description, manifest.keywords.join(" "), manifest.permissions.reason]) {
      expect(text).not.toMatch(/lightroom|photoshop|adobe|darktable|ansel|capture one|luminar|rembg|birefnet|onnx/i);
    }
  });

  it("credits the model", () => {
    expect(readme.split("## Credits and licence")[1]).toMatch(/BiRefNet/);
  });
});
