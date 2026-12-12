// The subject model as Safelight is told to run it, and where it is
// downloaded from: a fixed revision the manifest declares. Select Background names
// the very same file, pinned here too, so the two share one download and one
// run per photo; a change to either pin would split them.

import { describe, expect, it } from "vitest";
import manifest from "../safelight.json";
import { MODEL } from "../src/model";

describe("the subject model", () => {
  it("is BiRefNet-lite in half floats, pinned by revision, size and SHA-256", () => {
    expect(MODEL.url).toBe(
      "https://huggingface.co/onnx-community/BiRefNet_lite-ONNX/resolve/de15b22ba131738a16dff04aab8bdf8dc32e3ac1/onnx/model_fp16.onnx",
    );
    expect(MODEL.sha256).toBe("d39b897ceb16ae654c1731f3dba0cf9b368d9cae74b5a57459b455cc8bfec402");
    expect(MODEL.bytes).toBe(114_538_221);
  });

  it("has a name of its own, apart from AI Select's subject model", () => {
    expect(MODEL.name).toBe("Fine-edge subject model");
  });

  it("reads a 1024 px square normalized as ImageNet, and answers logits", () => {
    expect(MODEL).toMatchObject({ inputSize: 1024, mean: [0.485, 0.456, 0.406], std: [0.229, 0.224, 0.225], activation: "sigmoid" });
  });

  it("runs on the graphics card alone: on the processor it needs more than 4 GB", () => {
    expect(MODEL.backends).toEqual(["webgpu"]);
  });

  it("comes from an origin the manifest declares", () => {
    const origin = new URL(MODEL.url).origin;
    expect(manifest.permissions.network).toContain(origin);
    expect(manifest.permissions.reason).toMatch(/115 MB/);
  });

  it("needs the Safelight that makes a model's mask component in one call", () => {
    const [major, minor, patch] = manifest.minAppVersion.split(".").map(Number);
    expect(major * 1e6 + minor * 1e3 + patch).toBeGreaterThanOrEqual(3_002_010);
  });
});
