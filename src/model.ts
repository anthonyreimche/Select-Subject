// Select Subject, a Safelight extension (GPL-3.0-or-later).
// The subject model, downloaded once the first time the person asks for it,
// from a fixed revision, checked against its SHA-256 and kept by Safelight,
// which keeps one copy for every extension that names it: Select Subject and
// Select Background share it, and Safelight runs it once per photo for both.
//
// The model is BiRefNet-lite (Zheng Peng et al., MIT) in half floats, as the
// onnx-community publishes it. It reads a 1024 px square normalized by
// ImageNet's mean and spread and answers logits. It runs on the graphics
// card only: on the processor it needs more than the 4 GB a model is given.

import type { ImageModelSpec } from "./safelight";

export const MODEL = {
  url: "https://huggingface.co/onnx-community/BiRefNet_lite-ONNX/resolve/de15b22ba131738a16dff04aab8bdf8dc32e3ac1/onnx/model_fp16.onnx",
  sha256: "d39b897ceb16ae654c1731f3dba0cf9b368d9cae74b5a57459b455cc8bfec402",
  bytes: 114_538_221,
  name: "Fine-edge subject model",
  inputSize: 1024,
  mean: [0.485, 0.456, 0.406],
  std: [0.229, 0.224, 0.225],
  activation: "sigmoid",
  backends: ["webgpu"],
} as const satisfies ImageModelSpec;
