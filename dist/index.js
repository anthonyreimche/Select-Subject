//#endregion
//#region src/kind.ts
var e = {
	name: "subject",
	label: "Select Subject",
	icon: "◉",
	model: {
		url: "https://huggingface.co/onnx-community/BiRefNet_lite-ONNX/resolve/de15b22ba131738a16dff04aab8bdf8dc32e3ac1/onnx/model_fp16.onnx",
		sha256: "d39b897ceb16ae654c1731f3dba0cf9b368d9cae74b5a57459b455cc8bfec402",
		bytes: 114538221,
		name: "Fine-edge subject model",
		inputSize: 1024,
		mean: [
			.485,
			.456,
			.406
		],
		std: [
			.229,
			.224,
			.225
		],
		activation: "sigmoid",
		backends: ["webgpu"]
	},
	finds: "subject",
	invert: !1
}, t = null;
function n(n) {
	t = n.imageModels.registerMaskKind(e);
}
function r() {
	t?.(), t = null;
}
//#endregion
export { n as activate, r as deactivate };

//# sourceMappingURL=index.js.map