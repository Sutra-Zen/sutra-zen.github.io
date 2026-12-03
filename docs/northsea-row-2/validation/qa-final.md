# Northsea horizontal islands and true 3D boat — final QA

Result: **PASS**, with no unresolved findings. This QA agent did not publish or commit product changes.

- Portable CPU: 9 checks pass, 14 legal points, all 326 route edges, and 64 actual route-follow pairs. Island bounding-box centers share native Y600; X1100–5100 have positive gaps and match canonical mainland columns by affine mapping. Seven independent legacy dry positions migrate; legacy ocean resets safely.
- Cross-region CPU: both real grand-harbor to North book plans use North navigation seconds and accelerated sea travel.
- Compatibility audit: 8 checks pass, including protected original 2D/3D/readers/PWA files, original storage version 1 and yaw helper, original six controllers, and the optional attachment path sharing one renderer.
- Functional browser matrix: all 47 assertions completed, including eight-way keyboard/trusted touch boat movement, stopped heading, docks, migration/reload, reading gates/dialogues, city/shelf returns, grand-harbor travel, phone framing, overview, and reduced motion. Its original report remains marked fail because known overview/source updates occurred during that run.
- Source-stable scoped final matrix: 14 cases pass, including cold prepared-alpha loading, correct native source fragments, shared five-mask PNG cache, overview markers, water glints across all longitude bins, phone framing, shortest rotation through ±π, and settings pause.
- Scoped alpha retouch: 2 cases pass. Energy foreign canopy removed. The remaining tiny Wisdom dots prompted a final one-case cold retest, which passes on the latest source. QA inspected that image and confirmed dots absent while cliff, shore, stairs and pier remain complete.

Final chart-art.js SHA256: `637d8466f95dc2db7958000a857cf485994c647225de93ab3bd7f45d7810e079`.

Product findings fixed during QA: redundant/overlapping overview label, clipped return label, Faith water polygon seam and stupa triangle, hard camp cutout edge, transformed SVG alpha compositing error, CSS URL wrapper passed to image decode, and two foreign canopy remnants. The SVG issue was diagnosed independently of foreground registration; pre-decoded private PNG alpha masks fixed it without editing original RGB or adding a live canvas/renderer/animation loop.

Original failures and diagnostic snapshots are retained. Counts above represent different snapshots and targeted retests; they are not combined as unique checks on one source snapshot. Latest runtime hashes and precise source-change scope are in `combined-final.json`.

Environment: local Chromium with software ANGLE, viewport emulation and trusted CDP touch. No physical Safari or installed PWA test is claimed. Browser closed after the final case.

Evidence: `combined-final.json`, `findings.json`, `portable-cpu/validation.json`, `cross-region-cost.json`, `compatibility-audit.json`, `browser/report.json`, `browser/source-change-scope.json`, `browser-final/report.json`, `browser-retouch/report.json`, `browser-wisdom-final/report.json`. Final visually inspected Wisdom image: `browser-wisdom-final/wisdom-near-retouch.png`.

Reusable product test change by this agent: `scripts/check-game25d-northsea.mjs` now checks actual horizontal geometry, independent migration fixtures, all actual edge counts, real route-follow pairs and speed rather than obsolete hard counts.
