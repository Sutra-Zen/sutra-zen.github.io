#!/usr/bin/env node
// Repeatable cover/reader/journey checks. Fresh Chromium contexts; touch viewport
// emulation, not physical Safari/PWA QA. Optional music position is not game state.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  http = require("node:http"),
  crypto = require("node:crypto");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = path.resolve(__dirname, ".."),
  out = process.env.SUTRAZEN_ENTRY_OUTPUT || "/tmp/sutrazen-reader-entry";
fs.mkdirSync(out, { recursive: true });
const labels = {
    "zh-Hant": "純粹讀經",
    "zh-Hans": "纯粹读经",
    en: "Sutra Reader",
    ja: "経典を読む",
  },
  continuations = {
    "zh-Hant": "接續旅程",
    "zh-Hans": "接续旅程",
    en: "Continue Journey",
    ja: "旅を続ける",
  };
const saved = {
  version: 1,
  positionsRevision: 2,
  positions: { "four-truths": 6 },
  completed: [],
  activeBook: "four-truths",
};
const sources = [
  "game/index.html",
  "game_antigravity/index.html",
  "game_antigravity/app.js",
  "game_antigravity/cutscenes.js",
  "game_antigravity/styles.css",
  "play/title-screen.js",
  "play/title-screen.css",
  "play/journey/entry.js",
  "play/journey/journey.js",
  "play/sutra-reader-entry.js",
];
const report = {
  scope:
    "Chromium touch viewport emulation; optional music position excluded from game writes. No physical Safari/installed PWA claim.",
  sources: Object.fromEntries(
    sources.map((f) => [
      f,
      crypto
        .createHash("sha256")
        .update(fs.readFileSync(path.join(root, f)))
        .digest("hex"),
    ]),
  ),
  cases: [],
};
const flush = () =>
  fs.writeFileSync(
    path.join(out, "entry-validation.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
let server, browser, base;
async function serve() {
  if (process.env.SUTRAZEN_BASE_URL)
    return process.env.SUTRAZEN_BASE_URL.replace(/\/$/, "");
  const types = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
    ".png": "image/png",
    ".webp": "image/webp",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".mp3": "audio/mpeg",
  };
  server = http.createServer((req, res) => {
    let file;
    try {
      file = path.resolve(
        root,
        "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname),
      );
      if (file !== root && !file.startsWith(root + path.sep)) throw Error();
      if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file)) throw Error();
    } catch {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    const stream = fs.createReadStream(file);
    stream.on("error", () => res.destroy());
    res.on("close", () => stream.destroy());
    stream.pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return "http://127.0.0.1:" + server.address().port;
}
const snapshot = (p) =>
  p.evaluate(() =>
    Object.fromEntries(
      Object.entries(localStorage).filter(
        ([k]) =>
          !k.startsWith("sutrazen.reader.") &&
          !k.startsWith("sutrazen.sutra-reader.") &&
          !k.includes("music"),
      ),
    ),
  );
const state = (p) => p.evaluate(() => SutraZenAntigravityApp.getState());
const world = (p) =>
  p.waitForFunction(
    () => window.SutraZenAntigravityApp?.getState().worldReady,
    null,
    { timeout: 120000 },
  );
async function run(name, options, action) {
  const { width = 852, height = 393, lang = "zh-Hant", save = null } = options,
    context = await browser.newContext({
      viewport: { width, height },
      hasTouch: true,
      serviceWorkers: "block",
    }),
    writes = [],
    errors = [],
    requests = [];
  await context.exposeBinding("recordEntryWrite", (_, key, method) =>
    writes.push({ key, method }),
  );
  const seeds = {
    "sutrazen.ag.prefs.v1": JSON.stringify({
      lang,
      sfx: true,
      joystick: false,
      readerFit: "cover",
    }),
    "sutrazen.play.map-mode.v1": "3d",
    "sutrazen.play.continuous-position.v1": JSON.stringify({
      version: 1,
      x: 21.4,
      z: 66.2,
      yaw: 1,
    }),
    "sutrazen.bookmark.sentinel": "unchanged",
  };
  if (save) seeds["sutrazen.play.collection.v1"] = JSON.stringify(save);
  await context.addInitScript((seeds) => {
    if (!sessionStorage.getItem("reader-entry-qa-seeded")) {
      localStorage.clear();
      for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v);
      sessionStorage.setItem("reader-entry-qa-seeded", "1");
    }
    const set = Storage.prototype.setItem,
      remove = Storage.prototype.removeItem,
      game = (k) =>
        String(k).startsWith("sutrazen.play.") && !String(k).includes("music");
    Storage.prototype.setItem = function (k, v) {
      if (game(k)) window.recordEntryWrite(String(k), "set");
      return set.call(this, k, v);
    };
    Storage.prototype.removeItem = function (k) {
      if (game(k) && this.getItem(k) !== null)
        window.recordEntryWrite(String(k), "remove");
      return remove.call(this, k);
    };
  }, seeds);
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("request", (r) => requests.push(r.url()));
  const row = { name, ...options };
  try {
    Object.assign(row, await action({ page, writes, requests, seeds }));
    assert.deepEqual(errors, []);
    row.result = "pass";
  } catch (e) {
    row.result = "fail";
    row.error = String(e.stack || e);
    await page
      .screenshot({
        path: path.join(
          out,
          name.replace(/[^a-zA-Z0-9.-]/g, "_") + "-FAIL.png",
        ),
      })
      .catch(() => {});
  }
  row.errors = errors;
  report.cases.push(row);
  flush();
  console.log(row.result.toUpperCase(), name);
  await context.close();
}
(async () => {
  base = await serve();
  report.base = base;
  browser = await chromium.launch({
    executablePath: process.env.SUTRAZEN_BROWSER_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  for (const mode of ["ag", "legacy"])
    for (const save of [null, saved])
      for (const [lang, label] of Object.entries(labels))
        for (const [width, height] of [
          [393, 852],
          [852, 393],
        ])
          await run(
            `${mode}-${save ? "resume" : "new"}-${lang}-${width}x${height}`,
            { width, height, lang, save },
            async ({ page: p, seeds, requests, writes }) => {
              const cover = mode === "ag" ? "#ag-title" : "#game-title-screen",
                reader =
                  mode === "ag" ? "#ag-title-reader" : "[data-title-reader]";
              await p.goto(
                base + (mode === "ag" ? "/game_antigravity/" : "/game/"),
              );
              await p.locator(reader).waitFor();
              await p.waitForTimeout(150);
              assert.equal(await p.locator(reader).innerText(), label);
              assert.equal(
                await p.locator(cover + " [data-prologue]").count(),
                0,
              );
              const before = await snapshot(p);
              for (const [k, v] of Object.entries(seeds))
                assert.equal(before[k], v);
              const buttons = await p
                .locator(cover + " button")
                .evaluateAll((ns) =>
                  ns
                    .filter((n) => n.checkVisibility())
                    .slice(0, 3)
                    .map((n) => {
                      const r = n.getBoundingClientRect();
                      return {
                        text: n.textContent,
                        top: r.top,
                        bottom: r.bottom,
                        left: r.left,
                        right: r.right,
                        height: r.height,
                      };
                    }),
                );
              assert.equal(buttons.length, 3);
              assert.equal(buttons[1].text, label);
              assert(
                buttons.every(
                  (b) =>
                    b.top >= 0 &&
                    b.bottom <= height + 1 &&
                    b.left >= 0 &&
                    b.right <= width + 1 &&
                    b.height >= 44,
                ),
                JSON.stringify(buttons),
              );
              const heavy = requests.filter((u) =>
                /\/world\.js|\/prepared\/|three\.module|\/continuous\/artwork/.test(
                  u,
                ),
              );
              assert.deepEqual(heavy, []);
              assert.deepEqual(writes, []);
              if (save && width > height)
                await p.screenshot({
                  path: path.join(
                    out,
                    `${mode}-${lang}-${width}x${height}.png`,
                  ),
                });
              await p.locator(reader).click();
              await p.waitForURL("**/sutra-reader/**");
              const url = new URL(p.url());
              assert.equal(url.searchParams.get("lang"), lang);
              assert.equal(url.searchParams.get("return"), mode);
              await p.locator(".topic-card").first().waitFor();
              assert.equal(await p.locator(".topic-card").count(), 14);
              assert.deepEqual(await snapshot(p), before);
              await p.locator("#back-button").click();
              await p.locator(reader).waitFor();
              assert.equal(
                await p.locator(cover + " [data-prologue]").count(),
                0,
              );
              assert.deepEqual(await snapshot(p), before);
              assert.deepEqual(writes, []);
              return {
                actions: buttons,
                readerURL: url.pathname + url.search,
                heavyRequestsBeforeChoice: heavy,
                gameStorageUnchanged: true,
                gameWrites: writes,
              };
            },
          );
  await run("AG-new-Start-prologue-train-world", {}, async ({ page: p }) => {
    await p.goto(base + "/game_antigravity/");
    await p.locator("#ag-title-start").click();
    await p.locator('[data-cutscene="prologue"]').waitFor();
    assert.equal((await state(p)).trainSeen, false);
    await p.locator("[data-ag-enter-title]").click();
    await p.locator('[data-cutscene="train"]').waitFor();
    assert.equal((await state(p)).trainSeen, false);
    await p.locator("[data-ag-skip-world]").click();
    await world(p);
    const s = await state(p);
    assert.equal(s.screen, "world");
    assert(s.trainSeen);
    assert.equal(s.completedCount, 0);
    return { state: s };
  });
  await run(
    "AG-resume-Start-prologue-world-no-train-grant",
    { save: saved },
    async ({ page: p }) => {
      await p.goto(base + "/game_antigravity/");
      await p.locator("#ag-title-start").click();
      await p.locator('[data-cutscene="prologue"]').waitFor();
      await p.locator("[data-ag-enter-title]").click();
      await world(p);
      const s = await state(p);
      assert.equal(s.trainSeen, false);
      assert.equal(await p.locator('[data-cutscene="train"]').count(), 0);
      assert.equal(
        JSON.parse((await snapshot(p))["sutrazen.play.collection.v1"])
          .positions["four-truths"],
        6,
      );
      return { state: s };
    },
  );
  await run(
    "AG-map-bookmark-direct-world",
    { save: saved },
    async ({ page: p }) => {
      await p.goto(base + "/game_antigravity/#map");
      await world(p);
      const s = await state(p);
      assert.equal(s.screen, "world");
      assert.equal(s.cutscenePlaying, false);
      return { state: s };
    },
  );
  await run(
    "AG-completed-handoff-authored-outro",
    {
      save: {
        version: 1,
        positionsRevision: 2,
        positions: { "four-truths": 75 },
        completed: ["four-truths"],
        activeBook: "five-aggregates",
      },
    },
    async ({ page: p }) => {
      await p.goto(base + "/game_antigravity/?completed=four-truths#map");
      await world(p);
      await p.waitForFunction(
        () => SutraZenAntigravityApp.getState().storyOpen,
      );
      const s = await state(p);
      assert.equal(s.storyScene, "four-truths.return-wisdom.01");
      assert.equal(s.cutscenePlaying, false);
      return { state: s };
    },
  );
  await run(
    "legacy-new-Start-original-prologue-train",
    {},
    async ({ page: p }) => {
      await p.goto(base + "/game/");
      await p.locator("[data-title-start]").click();
      await p.locator("[data-prologue]").waitFor();
      assert.equal(await p.locator("[data-train-opening]").count(), 0);
      await p.locator("[data-prologue-skip]").click();
      await p.locator("[data-train-opening]").waitFor();
      return {
        completed: await p.evaluate(() => SutraZenJourney.getState().completed),
      };
    },
  );
  for (const [lang, label] of Object.entries(continuations))
    await run(
      "legacy-continuation-label-" + lang,
      { lang },
      async ({ page: p }) => {
        await p.goto(base + "/game/");
        await p.locator("[data-title-start]").click();
        await p.locator("[data-prologue]").waitFor();
        assert.equal(
          await p.locator("[data-prologue-skip]").innerText(),
          label,
        );
        return { label };
      },
    );
  await run(
    "AG-settings-live-locale-before-world",
    {},
    async ({ page: p, writes }) => {
      await p.goto(base + "/game_antigravity/");
      await p.locator("#ag-title-settings").click();
      for (const [lang, label] of Object.entries(labels)) {
        await p.locator(`.ag-lang-btn[data-lang="${lang}"]`).click();
        assert.equal(await p.locator("#ag-title-reader").innerText(), label);
        assert.equal((await state(p)).worldReady, false);
      }
      await p.locator("#ag-settings-close").click();
      assert.deepEqual(writes, []);
      return { worldReady: false, gameWrites: writes };
    },
  );
  report.result = report.cases.every((r) => r.result === "pass")
    ? "pass"
    : "fail";
  flush();
  process.exitCode = report.result === "pass" ? 0 : 1;
})()
  .catch((e) => {
    report.error = String(e.stack || e);
    report.result = "fail";
    flush();
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await browser?.close();
    if (server) {
      server.closeAllConnections();
      await new Promise((r) => server.close(r));
    }
  });
