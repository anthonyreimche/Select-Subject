# Select Subject

A Safelight extension that adds a one-click mask component to Masking: the photo's main subject, found for you with crisp edges, and ready to adjust like any other mask.

The subject is found on your computer, by a model that runs on your graphics card. Your photos are never uploaded.

## How to use it

1. In Develop, open **Masking**, choose **+ Create Mask** (or **+ Add Component** on a mask you have) and pick **Select Subject**. The component is made at once and starts looking.
2. The first time, choose **Download model**. The model is about 115 MB, downloaded once and kept. **Select Background** uses the same file, so whichever of the two you use first downloads it for both.
3. The selection appears after a few seconds. If the photo has no clear subject, the component says so.
4. Fine-tune it:
   - **Edge** grows (right) or shrinks (left) the selection's outline.
   - **Feather** softens its edge.

![Select Subject picks out a small bird on a banana leaf, and the mask's Exposure brightens only the bird.](media/clip-bird.webp)

Invert, add, subtract and intersect it with Masking's other components as usual: the subject with a brush adding a hat it missed, say.

## Things to know

- Needs Safelight 3.2.11 or later, which runs the model and draws the selection.
- The subject is found once per photo and kept with the photo. Switching to **Select Background**, reopening the photo or exporting it never looks again, and the photo draws the same on a computer without the model.
- A selection follows the photo, not its edit: changing the exposure or the white balance never makes it look again. Replacing the file or rotating the photo does.
- The model needs a graphics card Safelight can use. On a computer without one, the component says so and stays empty, unless the photo was already looked at elsewhere.
- Subject finds the one thing the photo is about. On a busy scene with no clear subject it may pick out little or too much.
- A photo holds at most four components from extensions such as this one and Fuzzy Select.

## Languages

From 1.1.0, on Safelight 3.2.11 or newer, its name in Masking's component list follows Safelight's language: English, French, German, Simplified Chinese and Traditional Chinese. The translation is in `locales/`, keyed by the English text. The component's own panel (Download model, Edge, Feather) is Safelight's, and Undo's step names stay in English, because they are saved with the edit.

## The model

The model is checked against its SHA-256 when it is downloaded and every time it is read, and kept in Safelight's own data folder. It is removed when the last extension that uses it is uninstalled. See `THIRD-PARTY-NOTICES.md`.

## Credits and licence

The subject model is BiRefNet-lite, from BiRefNet by Peng Zheng and colleagues (https://github.com/ZhengPeng7/BiRefNet), licensed under the MIT licence, in the half-float ONNX export the onnx-community publishes on Hugging Face. Safelight runs the model and gives the component its Edge and Feather.

GPL-3.0-or-later. See `LICENSE`.
