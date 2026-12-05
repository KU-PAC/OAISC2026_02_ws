import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
const registry = await readFile(new URL("../src/scenes/index.ts", import.meta.url), "utf8");
const sceneCount = [...registry.matchAll(/id: "/g)].length;
const url = process.env.SLIDES_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
const errors = [],
  external = [],
  issues = [],
  states = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("request", (r) => {
  if (!r.url().startsWith(url) && !r.url().startsWith("data:"))
    external.push(r.url());
});
await mkdir(new URL("../test-results/", import.meta.url), { recursive: true });
try {
  await page.goto(url);
  await page.locator("h1").waitFor();
  const pos = () =>
    page
      .locator(".presentation")
      .evaluate((e) => ({
        scene: Number(e.dataset.sceneIndex),
        step: Number(e.dataset.step),
        id: e.dataset.scene,
      }));
  assert.deepEqual(await pos(), { scene: 0, step: 0, id: "title" });
  await page.keyboard.press("ArrowLeft");
  assert.equal((await pos()).step, 0);
  let index = 0;
  while (true) {
    const state = await pos();
    states.push(state);
    await page.waitForTimeout(300);
    const overflow = await page
      .locator(".scene")
      .last()
      .evaluate((root) => {
        const bad = [];
        const stage = root.closest(".stage").getBoundingClientRect();
        const footer = root
          .closest(".presentation")
          .querySelector("footer")
          .getBoundingClientRect();
        const scale = stage.width / 1920;
        const note = root.querySelector(".note")?.getBoundingClientRect();
        for (const el of root.querySelectorAll(
          "h1,h2,h3,p,pre,.note,.cover-topics,.cover-art-caption,.timeline,.reference-links,.design-content-row",
        )) {
          if (el.closest('[aria-hidden="true"]')) continue;
          const r = el.getBoundingClientRect();
          if (
            !r.width ||
            !r.height ||
            getComputedStyle(el).visibility === "hidden"
          )
            continue;
          if (
            r.right > stage.right + 2 ||
            r.left < stage.left - 2 ||
            r.bottom > footer.top - 5 * scale
          )
            bad.push({
              tag: el.tagName,
              text: el.textContent.slice(0, 65),
              bottom: Math.round(r.bottom),
              footer: Math.round(footer.top),
              right: Math.round(r.right),
            });
          if (
            note &&
            !el.closest(".note") &&
            r.top < note.bottom &&
            r.bottom > note.top - 8 * scale
          )
            bad.push({
              text: el.textContent.slice(0, 65),
              bottom: Math.round(r.bottom),
              noteTop: Math.round(note.top),
            });
          if (
            el.scrollWidth > el.clientWidth + 3 &&
            ["H1", "H2", "H3", "P", "PRE"].includes(el.tagName)
          )
            bad.push({
              text: el.textContent.slice(0, 65),
              scroll: el.scrollWidth,
              width: el.clientWidth,
            });
        }
        return bad;
      });
    if (overflow.length) issues.push({ state, overflow });
    if (state.id === "browser-examples" && state.step === 1) {
      assert.equal(await page.locator(".browser-examples .code-panel").count(), 2);
      for (const panel of await page.locator(".browser-examples .code-panel").all()) {
        assert.equal(await panel.evaluate(el => Number(getComputedStyle(el).opacity)), 1);
        assert.equal((await panel.textContent()).includes(String.raw`\n`), false);
      }
    }
    const finalStep = await page
      .getByRole("button", { name: "次の段階へ" })
      .isDisabled();
    const dots = await page.locator(".step-dots>span").count();
    if (state.step === dots - 1) {
      await page.waitForTimeout(100);
      await page.screenshot({
        path: new URL(
          `../test-results/${String(state.scene + 1).padStart(2, "0")}-${state.id}.png`,
          import.meta.url,
        ).pathname,
      });
    }
    if (finalStep) break;
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(({ scene, step }) => {
      const e = document.querySelector(".presentation");
      return (
        Number(e.dataset.sceneIndex) !== scene ||
        Number(e.dataset.step) !== step
      );
    }, state);
    if (++index > 200) throw Error("Navigation did not reach the end");
  }
  await writeFile(
    new URL("../test-results/report.json", import.meta.url),
    JSON.stringify(
      { sceneCount, stateCount: states.length, errors, external, issues },
      null,
      2,
    ),
  );
  const final = await pos();
  assert.equal(final.scene, sceneCount - 1);
  await page.keyboard.press("ArrowRight");
  assert.deepEqual(await pos(), final);
  // Reversing must restore each state, including every scene's last step.
  for (let i = states.length - 2; i >= 0; i--) {
    await page.keyboard.press("ArrowLeft");
    await page.waitForFunction((expected) => {
      const e = document.querySelector(".presentation");
      return (
        Number(e.dataset.sceneIndex) === expected.scene &&
        Number(e.dataset.step) === expected.step
      );
    }, states[i]);
  }
  // Send a burst of real repeated keys without waiting for transitions.
  await page.evaluate(() => {
    for (let i = 0; i < 20; i++)
      window.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "ArrowRight",
          repeat: true,
          bubbles: true,
        }),
      );
  });
  await page.waitForTimeout(100);
  assert.deepEqual(await pos(), states[20]);
  await page.evaluate(() => {
    for (let i = 0; i < 50; i++)
      window.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "ArrowLeft",
          repeat: true,
          bubbles: true,
        }),
      );
  });
  assert.equal((await pos()).scene, 0);
  assert.equal((await pos()).step, 0);
  // UI controls and the dialog must not steal navigation while help is open.
  await page.getByRole("button", { name: "次の段階へ" }).click();
  assert.equal((await pos()).step, 1);
  await page.getByRole("button", { name: "操作方法" }).click();
  await page.getByRole("dialog").waitFor({ state: "visible" });
  await page.keyboard.press("ArrowRight");
  assert.equal((await pos()).step, 1);
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  for (const viewport of [
    { width: 1366, height: 768 },
    { width: 1024, height: 768 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(80);
    const r = await page.locator(".stage").boundingBox();
    assert.ok(
      r.x >= -1 &&
        r.y >= -1 &&
        r.x + r.width <= viewport.width + 1 &&
        r.y + r.height <= viewport.height + 1,
    );
    assert.ok(Math.abs(r.width / r.height - 16 / 9) < 0.001);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollHeight > innerHeight,
      ),
      false,
    );
  }
  const localPage = await context.newPage();
  await localPage.route("**/*", (route) =>
    route.request().url().startsWith(url) ? route.continue() : route.abort(),
  );
  await localPage.goto(url);
  await localPage.locator("h1").waitFor();
  assert.equal(
    await localPage.locator(".presentation").getAttribute("data-scene"),
    "title",
  );
  await localPage.close();
  await context.setOffline(true);
  await page.keyboard.press("ArrowRight");
  assert.equal((await pos()).scene, 1);
  // Check animated forward/backward states with the OS motion preference enabled.
  const animatedContext = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    reducedMotion: "no-preference",
  });
  const animatedPage = await animatedContext.newPage();
  animatedPage.on("pageerror", (error) => errors.push(error.message));
  await animatedPage.goto(url);
  await animatedPage.locator("h1").waitFor();
  const javascriptStart = states.findIndex(s => s.id === "javascript" && s.step === 0);
  await animatedPage.evaluate((count) => {
    for (let i = 0; i < count; i++)
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  }, javascriptStart);
  await animatedPage.waitForTimeout(650);
  assert.equal(await animatedPage.locator(".presentation").getAttribute("data-scene"), "javascript");
  const detail = animatedPage.locator("#detail");
  assert.equal(await detail.isVisible(), false);
  await animatedPage.getByRole("button", { name: "詳細を見る", exact: true }).click();
  assert.equal(await detail.isVisible(), true);
  assert.equal(await animatedPage.getByRole("button", { name: "詳細を閉じる" }).getAttribute("aria-expanded"), "true");
  await animatedPage.getByRole("button", { name: "詳細を閉じる", exact: true }).click();
  assert.equal(await detail.isVisible(), false);
  await animatedPage.keyboard.press("ArrowRight");
  await animatedPage.waitForTimeout(650);
  assert.equal(await detail.isVisible(), true);
  await animatedPage.keyboard.press("ArrowRight");
  await animatedPage.waitForTimeout(650);
  assert.equal(await detail.isVisible(), false);
  await animatedPage.keyboard.press("ArrowLeft");
  await animatedPage.waitForTimeout(650);
  assert.equal(await detail.isVisible(), true);
  await animatedPage.screenshot({ path: new URL("../test-results/javascript-open.png", import.meta.url).pathname });
  await animatedPage.getByRole("button", { name: "全画面表示を切り替え" }).click();
  await animatedPage.waitForFunction(() => Boolean(document.fullscreenElement));
  await animatedPage.evaluate(() => document.exitFullscreen());
  await animatedContext.close();
  assert.deepEqual(errors, []);
  assert.deepEqual(external, []);
  await writeFile(
    new URL("../test-results/report.json", import.meta.url),
    JSON.stringify(
      { sceneCount, stateCount: states.length, errors, external, issues },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify(
      {
        sceneCount,
        stateCount: states.length,
        errors,
        external,
        overflowIssues: issues,
      },
      null,
      2,
    ),
  );
  assert.equal(
    issues.length,
    0,
    "Slide elements overflow (see test-results/report.json)",
  );
} finally {
  await browser.close();
}
