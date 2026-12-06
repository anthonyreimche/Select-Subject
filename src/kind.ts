// Select Subject, a Safelight extension (GPL-3.0-or-later).
// The kind of mask component this extension adds: the photo's main subject.
// Select Background is the same model's complement.

import type { ModelMaskKind } from "./safelight";
import { MODEL } from "./model";

export const KIND = {
  name: "subject",
  label: "Select Subject",
  icon: "◉",
  model: MODEL,
  finds: "subject",
  invert: false,
} as const satisfies ModelMaskKind;
