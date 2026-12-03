# Northern horizontal chart art

Five original native island fragments are translated, not widened or resampled. The original shore and explicit stupa/roof/tree regions have a sharp inner alpha mask; only the surrounding source-water halo fades9native pixels into the new sea tile. The final unwanted decorative-boat and white-ice exclusions are applied after the mask blur.

The original mask/filter paint-order mistake was identified using actual game screenshots: putting both on one rect filtered the white rectangle before its mask and left a hard polygon. The corrected nested group filters the masked child.

Snow uses a new imagegen natural-alpha extraction,1671×941, preserved unchanged. The tool retained the full northern seven-peak coast, so four horizontally fading source windows reflow its peak groups; the unique camp remains in the first window at its original anchors. It is not claimed pixel-identical to the original PNG. Two19×19 source template matches at dock480,291 and camp545,217 each found translation0,0; no uniform-scale correction was needed. Each asset group includes a native PNG, exact prompt and provenance JSON.

Actual faith and snow screenshots at1180×820 and the original QA landed positions were inspected after the fix. Actual concentration screenshot unexpectedly differs from the correct static tree capture and was immediately delegated to parent/QA for diagnosis; it is not a visual pass. No further source edits will occur without parent assignment.

## Transformed-mask compatibility follow-up

QA rasterized the same SVG alpha independently and found it correct. The actual wide transformed scene composited the SVG/filter CSS mask incorrectly; changing only the alpha mask to a PNG data URI resolved the tree image without changing RGB, position or foreground. The final implementation prepares five native1672×941vector-alpha PNG caches before scene ready, shares them between world and overview, and decodes them before mounting. No RGB artwork is drawn to canvas; no canvas is appended; no new renderer or frame loop is added. Canvas backing buffers are reduced to1×1 after serialization. Inspector returns metadata only, never PNG data URLs. Final five-island cold-start validation is performed by the QA owner.

## Final cold-start adapter and residual cleanup

The first cold-start retry caught a CSS-url/raw-data-URI adapter mistake. Root corrected the prepare call to decode cssMask.slice(5,-2); this correction is preserved. QA then passed14targeted checks with all five prepared PNG alpha masks. Visual review found two known overlapping source-crown remnants in energy/wisdom water halos. Only those two clean-alpha exclusions now remove the native concentration crown contour with2.5px edge blending. Two fresh actual-game captures at the exact prior QA near positions had zero JS/HTTP errors, stable source hashes, and were visually inspected with both residuals gone and the authored bank/stairs intact. The browser is closed. Independent QA owns the final two-case confirmation.
