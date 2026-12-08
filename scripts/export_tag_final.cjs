/* Verify and export the TAG! final deck using the bundled Playwright runtime. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../tag-final");
const thumbnails = path.join(root, "thumbnails");
const artifacts = path.resolve(__dirname, "../artifacts/tag-final");
const offline = path.join(artifacts, "TAG-Final-Presentation.html");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const source = pathToFileURL(path.join(root, "index.html")).href;
const executablePath = process.env.BROWSER_EXECUTABLE ||
  (process.platform === "win32" ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" : undefined);

function standaloneHtml() {
  const mime = { jpg: "jpeg", jpeg: "jpeg", png: "png", webp: "webp" };
  return read("index.html")
    .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, file) => `<style>${read(file)}</style>`)
    .replace(/<script src="([^"]+)" defer><\/script>/g, (_, file) => {
      const script = read(file).replace(/(["'])(assets\/[^"']+\.(jpe?g|png|webp))\1/g, (_, quote, asset, extension) => {
        const data = fs.readFileSync(path.join(root, asset)).toString("base64");
        return `${quote}data:image/${mime[extension]};base64,${data}${quote}`;
      });
      return `<script defer src="data:text/javascript;base64,${Buffer.from(script).toString("base64")}"></script>`;
    })
    .replace(/<a href="\.\.\/" aria-label="Back to slide archive">Archive<\/a>/, "")
    .replace('<a href="TAG-Final-Presentation.pdf">PDF</a>', "PDF version");
}

(async () => {
  fs.mkdirSync(thumbnails, { recursive: true });
  fs.mkdirSync(artifacts, { recursive: true });
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 850 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => errors.push(request.url()));
    const { slideCount } = JSON.parse(read("deck.json"));
    const displayedCount = String(slideCount).padStart(2, "0");
    await page.goto(source);
    assert.equal(await page.locator(".slide").count(), slideCount);
    assert.equal(await page.title(), "TAG! Final Presentation");
    assert.equal(await page.locator(".hero-subtitle span").textContent(), "Learn the technique and art of graffiti in VR.");
    assert.equal(await page.locator("#slide-counter").textContent(), `01 / ${displayedCount}`);
    assert.equal(await page.locator(".transport, #animation-time").count(), 0);
    assert.equal(await page.locator("#pause").textContent(), "Play");
    assert.equal(await page.evaluate(() => deckAPI.getState().elapsed), 5.65);
    await page.locator("#replay").click();
    await page.waitForFunction(() => deckAPI.getState().elapsed > .1);
    await page.locator("#pause").click();
    assert.equal(await page.evaluate(() => deckAPI.getState().paused), true);
    await page.evaluate(() => deckAPI.seek(4));
    assert.equal(await page.evaluate(() => deckAPI.getState().elapsed), 4);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.reload();
    await page.waitForFunction(() => deckAPI.getState().elapsed > .1 && !deckAPI.getState().paused);
    await page.evaluate(() => deckAPI.seek(7.9));
    await page.locator("#pause").click();
    await page.waitForFunction(() => {
      const state = deckAPI.getState();
      return state.currentSlide === 0 && !state.paused && state.elapsed < 1;
    });
    await page.emulateMedia({ reducedMotion: "reduce" });

    await page.locator("#next").click();
    assert.equal(new URL(page.url()).hash, "#slide-2");
    assert.equal(await page.locator("#replay").isDisabled(), true);
    assert.equal(await page.locator(".slide.active.final-video").count(), 1);
    await page.locator("#next").click();
    assert.match(await page.locator(".slide.active [aria-current=step]").textContent(), /^01Safety/);
    await page.keyboard.press("End");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Every Artwork Remembers");
    const evaluationSlides = page.locator(".final-evaluation");
    assert.deepEqual(await evaluationSlides.locator("h2").allTextContents(), [
      "Research Question", "Playtest Method", "What We Asked Players", "Findings & Next Steps",
    ]);
    const evaluationSlide = page.locator(".final-playtest");
    const loadedPhotos = await evaluationSlide.locator("img").evaluateAll(images =>
      images.map(image => image.complete && image.naturalWidth > 0)
    );
    assert.deepEqual(loadedPhotos, [true, true, true, true]);
    assert.equal(await page.locator(".evaluation-artwork img").evaluate(image =>
      image.complete && image.naturalWidth > 0
    ), true);
    assert.equal(await page.locator("#next").isDisabled(), true);
    await page.goBack();
    assert.equal(await page.locator("#slide-counter").textContent(), `03 / ${displayedCount}`);
    await page.keyboard.press("Home");
    assert.equal(await page.locator("#previous").isDisabled(), true);
    await page.keyboard.press("f");
    await page.waitForFunction(() => document.fullscreenElement);
    await page.keyboard.press("f");
    await page.waitForFunction(() => !document.fullscreenElement);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${source}#slide-7`);
    assert.equal(await page.locator(".slide.active h2").innerText(), "Learning Through Free Creation");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    await page.setViewportSize({ width: 1280, height: 850 });
    for (let i = 0; i < slideCount; i++) {
      await page.evaluate(index => {
        deckAPI.showSlide(index, { updateHash: false });
        deckAPI.seek(GraffitiMotion.staticTimes[index]);
        deckAPI.settleTransitions();
      }, i);
      const clipped = await page.locator(".slide.active").evaluate(slide => {
        const rail = slide.querySelector(".final-progress")?.getBoundingClientRect();
        const lastContent = slide.querySelector(".recording-time") ?? slide.querySelector(".final-body");
        const body = lastContent?.getBoundingClientRect();
        return body && body.bottom > (rail?.top ?? slide.getBoundingClientRect().bottom);
      });
      assert.ok(!clipped, `Slide ${i + 1} content is clipped or overlaps the progression row`);
      const headingOverlap = await page.locator(".slide.active").evaluate(slide => {
        const heading = slide.querySelector(".final-heading")?.getBoundingClientRect();
        return heading && [...slide.querySelectorAll(".final-topic, .final-visual")].some(node => {
          const box = node.getBoundingClientRect();
          return box.top < heading.bottom && box.bottom > heading.top &&
            box.left < heading.right && box.right > heading.left;
        });
      });
      assert.ok(!headingOverlap, `Slide ${i + 1} heading overlaps its content`);
      const filename = String(i + 1).padStart(2, "0");
      await page.locator(".stage").screenshot({ path: path.join(artifacts, `slide-${filename}.png`) });
      if (i < 3) {
        await page.locator(".stage").screenshot({
          path: path.join(thumbnails, `${filename}.webp`), type: "webp", quality: 85,
        });
      }
    }

    await page.evaluate(async () => {
      deckAPI.preparePrint();
      for (const canvas of document.querySelectorAll(".slide canvas")) {
        const image = new Image(canvas.width / 2, canvas.height / 2);
        image.src = canvas.toDataURL("image/png");
        image.alt = canvas.getAttribute("aria-label");
        await image.decode();
        canvas.replaceWith(image);
      }
      document.querySelectorAll(".slide").forEach(slide => {
        slide.inert = false;
        slide.removeAttribute("aria-hidden");
      });
      document.title = "TAG! Final Presentation";
    });
    await page.pdf({
      path: path.join(root, "TAG-Final-Presentation.pdf"),
      printBackground: true, preferCSSPageSize: true, tagged: true, displayHeaderFooter: false,
    });

    fs.writeFileSync(offline, standaloneHtml());
    await page.route("**/*", async route => {
      if (route.request().url() === pathToFileURL(offline).href) await route.continue();
      else await route.abort();
    });
    await page.goto(pathToFileURL(offline).href);
    assert.equal(await page.locator(".slide").count(), slideCount);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".slide.active.final-video a").getAttribute("href"), "https://youtu.be/5jVf7gn8JEk");
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Getting Ready to Spray");
    await page.keyboard.press("End");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Every Artwork Remembers");
    await page.keyboard.press("ArrowLeft");
    const videoFrame = page.locator(".slide.active .final-video-frame");
    assert.equal(await videoFrame.getByRole("link", { name: "Watch the TAG! demo on YouTube" })
      .getAttribute("href"), "https://youtu.be/5jVf7gn8JEk");
    assert.equal(await videoFrame.locator("iframe").count(), 0);
    assert.equal(await videoFrame.evaluate(frame => {
      const bounds = frame.getBoundingClientRect();
      const slide = frame.parentElement.getBoundingClientRect();
      return bounds.x === slide.x && bounds.y === slide.y &&
        bounds.width === slide.width && bounds.height === slide.height;
    }), true);
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Findings & Next Steps");
    assert.equal(await page.locator(".slide.active .evaluation-count").textContent(), "4/4");
    assert.equal(await page.locator(".slide.active .evaluation-artwork img").evaluate(image =>
      image.src.startsWith("data:image/png") && image.complete && image.naturalWidth > 0
    ), true);
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.locator(".slide.active h2").innerText(), "What We Asked Players");
    assert.equal(await page.locator(".slide.active li").count(), 5);
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Playtest Method");
    const embeddedPhotos = await page.locator(".slide.active img").evaluateAll(images =>
      images.map(image => image.src.startsWith("data:image/jpeg") && image.complete && image.naturalWidth > 0)
    );
    assert.deepEqual(embeddedPhotos, [true, true, true, true]);
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.locator(".slide.active h2").innerText(), "Research Question");
    assert.deepEqual(errors, []);
    console.log(`Verified ${slideCount} slides, playback, keyboard and fullscreen controls, history, mobile layout, and offline navigation. Exported PDF and archive thumbnails.`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
