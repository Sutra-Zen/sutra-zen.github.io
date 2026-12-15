# SutraZen — Codex project instructions

## Current repository and release target (verified 2026-11-19)
- Repository: https://github.com/Sutra-Zen/sutra-zen.github.io (GitHub repository ID 1441581789).
- Production: https://sutra-zen.github.io/ ; serve this repository at the domain root, with no project-path prefix.
- This is the renamed original project. Continue its existing history, fourteen books, illustrations and approved fixes.
- The current cloud checkout may still be `/workspace/sutrazen-map`; that is a local mount name, not a website URL. Verify `git remote -v` and current main before working; preserve local edits.
- GitHub Pages currently uses `main` and `/` (legacy branch source), with GitHub's managed `pages-build-deployment` workflow. Keep this method. When publication is authorized, use a reviewable branch/PR into main, then verify the exact merge SHA's Pages build and live behavior.
- Use current URLs in new work. Original handoff packages and historical artifact hashes stay intact; their old project names do not override this section.

## Purpose
Maintain the SutraZen Buddhist learning website and its interactive picture books. The human author discusses Buddhist source texts, storyboards, illustrations, narration, and interaction design in ChatGPT. Codex implements approved changes in this repository.

## Start of every task
1. Read this file, docs/PROJECT.md, and docs/HANDOFF.md.
2. Inspect the actual repository before modifying code. Treat documentation as context, not proof that a feature exists.
3. Follow the user's latest task instruction. If it conflicts with the handoff, ask before overwriting approved content.
4. Prefer small, reviewable changes. Do not recreate a picture book from scratch when existing source can be updated.
5. Do not assume unpublished artwork or HTML is present in GitHub. Request the missing asset/source when needed.

## Design and content rules
- Traditional Chinese (Taiwan) is the primary UI language. Proofread all Chinese labels carefully.
- Anthropomorphized characters use「他／他們」in player-facing game and picture-book narration.
- Preserve the established gentle hand-drawn children's picture-book style and consistent kitten character wherever relevant.
- Respect the original Buddhist references and distinguish scripture quotations from creative explanatory narration.
- Preserve the established 16:9 illustration style where applicable.
- Maintain usability on iPad/iPhone, including portrait and landscape layouts.
- Reuse established navigation, reading controls, and interaction patterns from existing books rather than introducing inconsistent controls.
- Every web reader must include the same reading-links pair:「閱讀原經」to its guide sources and「回修道地圖」to `../../index.html`, usable in portrait and landscape; the scripture dialog action is「本頁經文」. Reserve space for both links so they never cover scripture.
- All fourteen readers load root `reader-layout.js` / `reader-controls.css`. In landscape, prioritize the complete picture at its largest uncropped size, with naturally sized translucent black caption/scripture overlays. Use actual side gutters for controls; when space is insufficient, compact the controls at the screen edges instead of shrinking the picture to reserve rails. Keep original image-relative labels/masks and contain the whole image when the viewport ratio itself cannot fit full height; never crop it.
- On illustrated pages, provide「關閉字幕／打開字幕」to temporarily hide and restore the upper narration and lower scripture bands. Keep the choice within the open reader, default to visible after reloading, and preserve every cue, quote, artwork label, comic focus and progress rule. Keep Heart Sutra, text-only summaries and endings readable with the toggle hidden. The landscape toggle sits above the fixed bottom-right scripture action; do not restore click/Enter/Space image-enlargement dialogs. Preserve normal browser pinch zoom.
- Keep the original landscape control groups consistent: return/menu at the top, page arrows near the middle, source/map stack at bottom left and scripture button at bottom right. The bottom groups are fixed to the bottom safe inset on every page; never relocate them to avoid artwork labels. Other controls may avoid labels within 64px of their usual position, respecting the fixed bottom groups; no cross-rail relocation. Readers explicitly marked `data-reader-fixed-navigation="true"` (Four Jhānas, Five Faculties/Powers and Seven Awakening Factors, per the author's 2026-12-12 consistency and Book14 instructions) keep ordinary previous/next controls at their side centers with the standard filled paint; do not shift, shrink, or turn those controls into outline-only glyphs to avoid artwork. Keep scripture in the shared bottom reading band rather than scene-specific floating lanes.
- Caption/scripture backgrounds follow the actual text line count; do not reserve a fixed two/three-line band or resize artwork between short and long captions. On illustrated landscape pages, scripture is capped at three actual body-line heights, with titles/notes/cards sharing that space and the full content scrollable inside the original host; short quotations keep their natural height. Preserve portrait document flow and special Heart Sutra / text-summary pages, and retain the original scripture dialog, menu and touch controls. Paginate narration only through the book's original data; never drop text or replace it with a whole-scene sidebar reader.
- On picture pages, suppress redundant blank lines and lower-scripture block/card spacing, preserving authored single breaks, every raw character and full-text dialog formatting. Do not compact Heart Sutra, text-only summaries or endings.
- Ordinary game chapters finish all authored outro dialogue before a separate module notice with no character portrait, keeping「回到地圖」clearly available and optionally offering「去城池看看〈模組名〉→」when that chapter places a new city module (per the author's 2026-12-15 instruction). Keep the map free afterward; new chapter entries require explicit selection. Preserve existing pending dialogue/notice recovery and the final masked-Mara「觀看結局」gate.
- Source sections use the shared source cards: scripture title, edition/translator, original Chinese/translated text button, annotated-guide or Pali-comparison button, provider labels and directly visible excerpts. Video screenshots are supplementary evidence, not replacements for scripture access.
- End each book with the established editorial note explaining its actual Āgama/scripture basis and that interpretation follows the original scriptures, followed by the shared restart action. Keep「走入經藏的起點」without「溫柔」.
- Do not let annotations obscure important artwork or scripture text.
- In illustrated landscape readers, move only genuinely occluded web teaching labels clear of visible caption/scripture bands and controls. Preserve their native text, font, transform and source coordinates; apply a small independent CSS translate to the whole label, keeping window columns/order. Leave already visible labels beside their illustrated objects. Reset these adjustments outside landscape; do not move baked image text or full narrative/summary blocks. Treat any `limited` placement as unresolved during QA.
- Recheck label placement when the visible viewport changes (Safari toolbar, orientation, fullscreen/app web view or fonts), without reserving a fixed browser-toolbar height or disabling pinch zoom. Constrain panel-local comic labels to the active panel when they fit; inspect every native comic reading state, including both lower panels, rather than grouping by label layout. Keep caption/scripture text clear of app safe-area insets. WebKitGTK tests are not physical iPad Safari tests.
- Avoid adding unnecessary signposts, labels, or UI elements.
- Practice-map dialogs use the shared `map-topic-resources.css` cards in this order:「專頁說明」「翻頁繪本」「繪本影片」(lavender / blue / coral). Preserve concise descriptions, link subtopics to their existing parent resources, and label overview links explicitly when they lead to the shelf/video sections.

## Engineering and release safeguards
- Inspect index.html, shelf.css, and the relevant book directory before changing shared navigation.
- Preserve working books and their routes; do not delete or rename existing assets without explicit approval.
- Validate HTML/CSS/JS and test interactive buttons, navigation, image loading, and mobile portrait/landscape behavior as far as the environment permits.
- If browser testing is unavailable, report that limitation explicitly. Never claim a successful visual test without performing one.
- Do not deploy or merge into the production branch unless the user explicitly requests publication. Prefer a branch/PR for review when possible.
- Report which files changed, what was tested, and the preview or published URL only when verified.
- Update docs/HANDOFF.md after completing a task, recording what changed and what remains unverified.

## Source of truth
Actual repository files and verified live behavior govern implementation status. docs/HANDOFF.md records design decisions and outstanding work, not proof of deployment.

## Buddhist source discovery
- Actively research references rather than treating an unsuccessful search or network denial as proof that a source is absent.
- For annotations to all four Chinese Āgamas, start at https://buddhaspace.org/main/modules/dokuwiki/ and follow the appropriate collection/volume/section. The site is not limited to 雜阿含; do not apply one collection's path pattern to another.
- For Pali canon references, look for a verified Traditional Chinese translation and identify the translator; present Chinese access before comparison languages where available. Preserve distinct labels for ancient Chinese texts, modern translations, Pali originals and annotations.
- If a provider is blocked, inspect its authoritative public data repository when available and clearly distinguish verified source content from an untested website URL. Do not ask the author to find material that can be researched independently.

## Reader touch controls (all current and future books)
- Every book reader must load the root `reader-controls.css` using the appropriate relative path (currently `../../reader-controls.css`).
- Keep previous/next buttons inside `.controls`; shared `touch-action: manipulation` prevents rapid taps from triggering double-tap zoom in portrait and landscape. Preserve pinch zoom and normal scrolling; do not use `user-scalable=no`, `maximum-scale=1`, or document-wide touch prevention.
- Verify computed touch-action and rapid previous/next taps at phone/iPad portrait and landscape sizes. Real Safari gesture behavior must be reported separately from Chromium simulation.

## SEO and Google verification (2026-11-21-r2)
- Fifteen public guide/homepage heads use docs/seo/seo_pages.json via scripts/site_seo.py; run `python3 -B scripts/build-seo.py --check` after guide work. Guide builders must apply the shared metadata after generating head content. Keep reader metadata separate.
- Preserve root `googlee0c995331ec518ae.html` byte-for-byte permanently; never delete, rename, template, move, or replace it during releases. Its SHA-256 is recorded in docs/seo/site-verification.json.
- Keep sitemap at the root with canonical URLs, retain existing robots rules (search and model-training policies are independent), and use only verified data in sharing/structured metadata.
