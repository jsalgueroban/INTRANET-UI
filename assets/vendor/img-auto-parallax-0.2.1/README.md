# img-auto-parallax 0.2.1

Source: https://github.com/antfu/img-auto-parallax

Unmodified browser files from the npm package `img-auto-parallax-cdn@0.2.1`:
`index.mjs`, `src-BN0Rp6aP.mjs`, `dist-BBuvede8.mjs`.
The bundled renderer includes vgpu 0.6.0. Preserve LICENSE.md and LICENSE-vgpu.txt.

Only precomputed depth maps are supported by this local integration. Models,
ONNX Runtime and WASM are intentionally excluded and must not be requested by
the pages. Every enhanced image must have `src-depth` set before connecting.
To enable browser inference in future, install the full upstream distribution
and review its model/dependency licenses and loading cost first.

The two depth PNGs are generated with `img-auto-parallax-build@0.2.1` and its
Depth Anything V2 Small model (Apache-2.0). The model is used in development,
not shipped to visitors. Regeneration: `scripts/precompute-image-depth.ps1`.

The existing photograph is the semantic and visual fallback. Enhancement is
loaded after the page, uses no automatic idle motion or gyro prompts, and is
disabled for reduced motion, data saving and hidden pages. The renderer also
pauses outside the viewport and releases its per-element GPU view after delay.

Rollback: remove the `data-depth-map` attributes and the image-depth CSS/module
references from inicio.html, index.html and login.html. Existing pointer motion
handlers automatically resume for photographs without this attribute.
