import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { spawn } from "node:child_process";

const modulePath = process.env.KOPI_CEMENG_PUPPETEER_MODULE;
const { default: puppeteer } = await import(
  modulePath
    ? pathToFileURL(modulePath).href
    : "/tmp/kopi-cemeng-browser/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js"
);
const reference = process.argv.includes("--reference");
const development = process.argv.includes("--dev");
const darkReference = process.argv.includes("--dark");
const providedURL = process.argv.find((arg) => arg.startsWith("--url="))?.slice(6) || process.env.KOPI_CEMENG_BASE_URL;
const baseURL = reference
  ? "https://shining-platforms-712748.framer.app/"
  : providedURL || `http://localhost:${development ? "3101" : "3100"}`;
const output = "/tmp/kopi-cemeng-browser-results";
await mkdir(output, { recursive: true });
let server;
if (!reference && !providedURL) {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", development ? "dev" : "start", "--port", development ? "3101" : "3100"], { stdio: ["ignore", "pipe", "pipe"] });
  server.stderr.on("data", (data) => process.stderr.write(data));
  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    try { if ((await fetch(baseURL)).ok) { ready = true; break; } } catch { /* Wait for the production server to bind. */ }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!ready) { server.kill(); throw new Error("Production server did not start"); }
}
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const errors = [];
const checks = [];

try {
  const page = await browser.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  if (!reference) page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: darkReference ? "dark" : "light" }]);
  for (const width of [1920, 1440, 1024, 810, 390, 320]) {
    await page.setViewport({ width, height: 1000, deviceScaleFactor: 1 });
    await page.goto(baseURL, { waitUntil: "networkidle2", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    if (reference) {
      await page.addStyleTag({ content: '[data-framer-name] { opacity: 1 !important; transform: none !important; transition: none !important; }' });
    }
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 650) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    if (!reference) {
      await page.waitForFunction(() => [...document.images].every((img) => img.complete && img.naturalWidth > 0), { timeout: 30000 });
    }
    await new Promise((resolve) => setTimeout(resolve, 1300));
    const measurements = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      theme: {
        background: getComputedStyle(document.body).backgroundColor,
        font: getComputedStyle(document.body).fontFamily,
        headingFont: getComputedStyle(document.querySelector("h1") || document.body).fontFamily,
        headingColor: getComputedStyle(document.querySelector("h1") || document.body).color,
        paper: getComputedStyle(document.documentElement).getPropertyValue("--paper"),
        skipPosition: getComputedStyle(document.querySelector(".skip-link") || document.body).position,
        loadedFonts: [...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family),
      },
      blocks: [...document.querySelectorAll("[data-framer-name], .section, .hero, .site-header, .visit, .contact-cta, .review-summary")]
        .filter((el) => el.getBoundingClientRect().width && el.getBoundingClientRect().height)
        .map((el) => {
          const rect = el.getBoundingClientRect();
          const css = getComputedStyle(el);
          return {
            name: el.dataset.framerName || el.className,
            x: rect.x, y: rect.y, width: rect.width, height: rect.height,
            padding: css.padding, gap: css.gap, background: css.backgroundColor,
          };
        }),
      brokenImages: [...document.images].filter((img) => !img.complete || !img.naturalWidth).map((img) => img.src),
    }));
    const prefix = `${reference ? darkReference ? "reference-dark" : "reference" : development ? "development" : "local"}-${width}`;
    await writeFile(`${output}/${prefix}.json`, JSON.stringify(measurements, null, 2));
    await page.screenshot({ path: `${output}/${prefix}.png`, fullPage: true });
    if (width >= 1440) await page.screenshot({ path: `${output}/${prefix}-hero.png` });
    if (!reference) {
      const order = await page.$eval(".navigation-action", (link) => {
        const { x, y, width, height } = link.getBoundingClientRect();
        return {
          href: link.href,
          label: link.innerText.trim(),
          reachable: link.contains(document.elementFromPoint(x + width / 2, y + height / 2)),
        };
      });
      const whatsapp = new URL(order.href);
      assert.equal(whatsapp.origin + whatsapp.pathname, "https://wa.me/6285230842427");
      assert.match(whatsapp.searchParams.get("text"), /Kopi Cemeng.*menu dan harga/s);
      assert.equal(order.label, width < 810 ? "Pesan" : "Pesan Sekarang");
      assert(order.reachable, `WhatsApp button obscured at ${width}px`);
      assert(measurements.scrollWidth <= width, `Horizontal overflow at ${width}px`);
      assert.deepEqual(measurements.brokenImages, [], `Broken images at ${width}px`);
      assert.equal(measurements.theme.background, "rgb(23, 23, 19)", `Dark background missing at ${width}px`);
      assert.match(measurements.theme.font, /DM Sans/, `Body font missing at ${width}px`);
      assert.match(measurements.theme.headingFont, /Instrument Serif/, `Heading font missing at ${width}px`);
      assert.equal(measurements.theme.headingColor, "rgb(245, 241, 232)", `Hero contrast broken at ${width}px`);
      assert.equal(measurements.theme.skipPosition, "fixed", `Global CSS missing at ${width}px`);
      assert(measurements.theme.loadedFonts.some((font) => font.includes("Instrument Serif")), "Serif font file not loaded");
      assert(measurements.theme.loadedFonts.some((font) => font.includes("DM Sans")), "Body font file not loaded");
      checks.push(`Layout ${width}px: no overflow or broken images`);
      checks.push(`Theme ${width}px: dark colors, loaded fonts, and global CSS verified`);
    }
    console.log(`${prefix}: ${measurements.scrollWidth}px scroll width`);
  }
  if (!reference) {
    checks.push("Navbar: WhatsApp number, message, label and clickable area checked at every width");
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(baseURL, { waitUntil: "networkidle2" });
    await page.click(".menu-toggle");
    assert.equal(await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded")), "true");
    await page.waitForFunction(() => getComputedStyle(document.querySelector(".mobile-navigation")).opacity === "1");
    await page.screenshot({ path: `${output}/${development ? "development" : "local"}-mobile-menu.png` });
    await page.keyboard.press("Escape");
    assert.equal(await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded")), "false");
    checks.push("Mobile navigation: opens and closes with Escape");
    await page.click(".menu-toggle");
    await page.click(".visit-strip p");
    assert.equal(await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded")), "false");
    checks.push("Mobile navigation: outside click closes the panel");
    await page.click(".menu-toggle");
    await page.setViewport({ width: 1024, height: 844 });
    await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "false");
    await page.setViewport({ width: 390, height: 844 });
    assert.equal(await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded")), "false");
    checks.push("Mobile navigation: resizing to desktop closes it and it stays closed when returning to mobile");
    await page.click(".menu-toggle");
    await page.click('.mobile-navigation a[href="#menu"]');
    assert.equal(await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded")), "false");
    checks.push("Mobile navigation: anchor scrolls and closes menu");
    await page.waitForFunction(() => location.hash === "#menu" && Math.abs(document.querySelector("#menu").getBoundingClientRect().top - 84) < 2);
    await page.click(".product-card");
    await page.waitForSelector(".product-dialog[open]");
    await page.$eval(".product-dialog", (el) => Promise.all(el.getAnimations().map(animation => animation.finished)));
    assert(Math.abs(await page.$eval(".product-dialog", (el) => el.getBoundingClientRect().bottom - innerHeight)) < 2);
    await page.keyboard.press("Escape");
    checks.push("Mobile product details open as a bottom sheet");
    await page.click(".menu-toggle");
    await page.click('.mobile-navigation a[href="#suasana"]');
    await page.waitForFunction(() => location.hash === "#suasana" && Math.abs(document.querySelector("#suasana").getBoundingClientRect().top - 84) < 2);
    await page.waitForFunction(() => [...document.querySelectorAll(".gallery-item")].every((item) => getComputedStyle(item).transform === "none"));
    await page.click(".gallery-item");
    await page.waitForSelector(".gallery-dialog[open]");
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.$eval(".gallery-controls p", (el) => el.textContent), "3 / 3");
    await page.keyboard.press("ArrowRight");
    await page.click(".gallery-controls button:last-child");
    assert.equal(await page.$eval(".gallery-controls p", (el) => el.textContent), "2 / 3");
    await page.waitForFunction(() => document.querySelector(".gallery-view img")?.naturalWidth > 0);
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.activeElement === document.querySelector(".gallery-item")), true);
    checks.push("Gallery: mobile navigation, enlarged image, arrow keys, wraparound, buttons and focus return");
    await page.setViewport({ width: 1440, height: 1000 });
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelector(".hero-image")?.naturalWidth > 0);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => document.querySelector(".hero").getAnimations({ subtree: true })
      .some(animation => animation.animationName === "steam"));
    await new Promise(resolve => setTimeout(resolve, 420));
    await page.screenshot({ path: `${output}/hero-in-motion.png` });
    checks.push("Hero: coffee image loads and steam animation is active");
    await page.$eval(".product-grid", el => el.scrollIntoView({ behavior: "instant", block: "end" }));
    await page.waitForSelector(".product-grid.is-revealed");
    const menuMotion = await page.$$eval(".product-card", cards => {
      return cards.map(card => {
        const cover = getComputedStyle(card, "::after");
        return [getComputedStyle(card).transform, cover.animationName, cover.animationDelay];
      });
    });
    assert.deepEqual(menuMotion, ["0s", "0.08s", "0.16s"].map(delay => ["none", "menu-sweep", delay]));
    await new Promise(resolve => setTimeout(resolve, 280));
    await page.screenshot({ path: `${output}/menu-in-motion.png` });
    await page.waitForFunction(() => [...document.querySelectorAll(".product-card")].every(card =>
      new DOMMatrix(getComputedStyle(card, "::after").transform).e >= card.clientWidth));
    await page.hover(".product-card");
    await page.$eval(".product-card .menu-art", el => Promise.all(el.getAnimations().map(animation => animation.finished)));
    assert.equal(await page.$eval(".product-card .menu-art", el => getComputedStyle(el).transform), "none");
    checks.push("Menu: cards stay in place during entry and icons stay upright on hover");
    await page.$eval("#about", (el) => el.scrollIntoView({ behavior: "instant" }));
    await page.waitForFunction(() => {
      const moon = document.querySelector(".cart-moon");
      const lamp = document.querySelector(".cart-lamp");
      const cart = new DOMMatrix(getComputedStyle(document.querySelector(".cart-body")).transform);
      const wheel = new DOMMatrix(getComputedStyle(document.querySelector(".cart-wheel")).transform);
      return cart.e < -20 && cart.e > -350 && Math.abs(wheel.b) > 0.05 &&
        new DOMMatrix(getComputedStyle(moon).transform).f > 0 && Number(getComputedStyle(lamp).opacity) < 1;
    }, { timeout: 4000 });
    await page.screenshot({ path: `${output}/cart-in-motion.png` });
    await page.waitForFunction(() => [...document.querySelectorAll(".cart-lamp")].every((lamp) => getComputedStyle(lamp).opacity === "1"));
    assert.equal(await page.$eval(".cart-body", el => new DOMMatrix(getComputedStyle(el).transform).e), 0);
    assert.equal(await page.$eval(".site-header", (el) => el.classList.contains("is-compact")), true);
    checks.push("Story: cart rolls in, moon rises, lamps turn on and navbar compacts on scroll");
    for (const section of ["menu", "about", "suasana", "visit", "home"]) {
      await page.$eval(`#${section}`, (el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
      await page.waitForFunction((id) => document.querySelector(`.desktop-navigation a[href="#${id}"]`)?.getAttribute("aria-current") === "location", {}, section);
    }
    checks.push("Desktop navigation: active link tracks menu, story, gallery, location and home on scroll");
    const anchors = await page.$$eval('a[href^="#"]', (elements) => elements.map((el) => el.getAttribute("href")));
    for (const href of new Set(anchors)) {
      assert(href.length > 1 && await page.$(href), `Missing anchor target: ${href}`);
    }
    checks.push("All navigation anchors resolve to existing sections");
    const links = await page.$$('a[href^="#"]:not(.skip-link)');
    for (const link of links) {
      if (!await link.isVisible()) continue;
      const href = await link.evaluate((el) => el.getAttribute("href"));
      await link.click();
      await page.waitForFunction((value) => location.hash === value, {}, href);
    }
    checks.push("Every visible desktop anchor: clicked and verified URL hash");
    await page.click('[data-category="all"]');
    const productCards = await page.$$(".product-card");
    const names = await page.$$eval(".product-card h3", (els) => els.map((el) => el.textContent));
    assert.deepEqual(names, ["Espresso", "Joshua", "Soto"]);
    const bodyText = await page.evaluate(() => document.body.innerText);
    assert.doesNotMatch(bodyText, /Morning Bell|Night Bloom|Afterglow|Daybreak|Rp\s?[\d.]+|\$/);
    assert.match(bodyText, /Jilupat/);
    assert.match(bodyText, /2021/);
    assert.match(bodyText, /Sempusari/);
    assert.match(bodyText, /18\.00–02\.30 WIB/);
    assert.match(bodyText, /17 ulasan/);
    assert.match(bodyText, /0852-3084-2427/);
    assert.doesNotMatch(bodyText, /0822-3470-4684|Sumber cerita/);
    assert.equal(await page.$(".newsletter-form"), null);
    assert.equal(await page.$(".testimonial"), null);
    checks.push("Research content: three sourced menus, business history, current Maps hours/contact, no invented prices or reviews");
    for (let index = 0; index < productCards.length; index++) {
      const expected = await productCards[index].$eval("h3", (el) => el.textContent);
      await productCards[index].click();
      await page.waitForSelector(".product-dialog[open]");
      assert.equal(await page.$eval("#product-dialog-title", (el) => el.textContent), expected);
      assert.equal(await page.$(".dialog-copy strong"), null, "Unverified prices must remain hidden");
      assert.equal(await page.$eval(".menu-contact", (el) => el.getAttribute("href")), "tel:+6285230842427");
      if (index === 0) await page.keyboard.press("Escape");
      else if (index === 1) await page.click(".dialog-close");
      else await page.click(".dialog-copy .text-link");
      assert.equal(await page.$(".product-dialog[open]"), null);
    }
    checks.push("All three menu details: correct content/phone; Escape, close icon, and return button dismiss dialog");
    for (const [category, expectedName] of [["coffee", "Espresso"], ["drinks", "Joshua"], ["food", "Soto"]]) {
      await page.click(`[data-category="${category}"]`);
      assert.deepEqual(await page.$$eval(".product-card h3", (els) => els.map((el) => el.textContent)), [expectedName]);
      assert.equal(await page.$eval(".product-card", el => getComputedStyle(el, "::after").animationName), "menu-sweep");
    }
    await page.click('[data-category="all"]');
    assert.equal(await page.$$eval(".product-card", (els) => els.length), 3);
    checks.push("Coffee/drinks/food filters show matching menus; show-all button restores all three");
    await page.click(".product-card");
    await page.waitForSelector(".product-dialog[open]");
    await page.mouse.click(10, 10);
    assert.equal(await page.$(".product-dialog[open]"), null);
    checks.push("Product dialog: backdrop click closes it");
    const telephoneLinks = await page.$$eval(".phone-link", (els) => els.map((el) => el.getAttribute("href")));
    assert(telephoneLinks.length >= 2 && telephoneLinks.every((href) => href === "tel:+6285230842427"));
    const mapLinks = await page.$$eval(".directions-link, .reviews-link", (els) => els.map((el) => ({ href: el.getAttribute("href"), target: el.getAttribute("target") })));
    assert(mapLinks.length >= 2 && mapLinks.every((link) => link.href === "https://www.google.com/maps?cid=7028829213413913528" && link.target === "_blank"));
    const embed = await page.$eval(".visit-map iframe", (el) => ({ src: el.src, title: el.title, width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height }));
    assert(embed.src.includes("0x618b6aede46cb3b8") && embed.title.includes("Google Maps") && embed.width > 0 && embed.height > 0);
    await page.$eval(".visit-map", (el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
    const mapFrame = await (await page.$(".visit-map iframe")).contentFrame();
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await mapFrame.waitForSelector(".gm-style", { timeout: 15000 });
    await page.screenshot({ path: `${output}/${development ? "development" : "local"}-visit.png` });
    checks.push("Visit: Google Maps initialized, supplied place ID/directions/reviews links, and correct telephone destinations");
    await page.goto(baseURL, { waitUntil: "networkidle2" });
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.className), "skip-link");
    assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), "solid");
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content");
    checks.push("Keyboard: visible focus on skip link; Enter focuses main content");
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.reload({ waitUntil: "networkidle2" });
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
    const heroMotion = await page.$eval(".hero", (hero) => ({
      animations: hero.getAnimations({ subtree: true }).length,
      opacity: getComputedStyle(hero.querySelector("h1")).opacity,
    }));
    assert.deepEqual(heroMotion, { animations: 0, opacity: "1" });
    await page.$eval("#menu", el => el.scrollIntoView());
    assert.equal(await page.$eval(".product-card", el => getComputedStyle(el, "::after").animationName), "none");
    await page.$eval("#about", (el) => el.scrollIntoView());
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.$eval(".cart-moon", (el) => getComputedStyle(el).transform), "none");
    assert.equal(await page.$eval(".cart-body", (el) => getComputedStyle(el).transform), "none");
    assert.equal(await page.$eval(".gallery-item", (el) => getComputedStyle(el).transform), "none");
    checks.push("Reduced motion: smooth scrolling, hero, cart and gallery animations disabled");
    assert.deepEqual(errors, [], "Browser runtime errors");
    checks.push("No browser runtime errors");
    await writeFile(`${output}/${development ? "development-" : ""}checks.json`, JSON.stringify(checks, null, 2));
    console.log(checks.join("\n"));
  }
} finally {
  await browser.close();
  server?.kill();
}
