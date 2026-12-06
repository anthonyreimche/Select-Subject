// What activate() registers: one mask component kind Safelight makes from the
// subject model (api.imageModels.registerMaskKind), which Masking lists as
// "Select Subject"; deactivate() takes it back.

import { describe, expect, it } from "vitest";
import type { ImageModelsAPI, ModelMaskKind } from "../src/safelight";
import { activate, deactivate } from "../src/index";
import { MODEL } from "../src/model";

function fakeApi() {
  const kinds: ModelMaskKind[] = [];
  let stops = 0;
  const unused = () => Promise.reject(new Error("not used by this extension"));
  const imageModels: ImageModelsAPI = {
    registerMaskKind: (kind) => {
      kinds.push(kind);
      return () => void stops++;
    },
    photoMask: unused,
    shapeMask: unused,
  };
  return { api: { imageModels }, kinds, stops: () => stops };
}

describe("activate", () => {
  it("registers one model-backed mask component kind", () => {
    const rig = fakeApi();
    activate(rig.api);
    expect(rig.kinds).toEqual([
      { name: "subject", label: "Select Subject", icon: "◉", model: MODEL, finds: "subject", invert: false },
    ]);
    deactivate();
  });

  it("takes its kind back when it stops, once", () => {
    const rig = fakeApi();
    activate(rig.api);
    deactivate();
    deactivate();
    expect(rig.stops()).toBe(1);
  });
});
