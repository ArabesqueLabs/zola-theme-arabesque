#!/usr/bin/env node
// Takes the screenshots of the demo site: the ones the docs and posts show
// (content/screenshots/), the README's (screenshots/), and the one Zola's
// theme gallery shows (screenshot.png); and prints the demo résumé's PDF.
//
//   node scripts/screenshots.mjs            # all of them
//   node scripts/screenshots.mjs home post  # only those whose name starts so
//
// Needs Zola, Node 22 or later (for its WebSocket), ImageMagick (`magick`,
// for screenshot.png) and Chrome or Chromium; set CHROME to its path if it
// isn't in the usual place. Nothing to install: it drives the browser
// through the DevTools protocol. Motion is reduced, so the hero's pattern
// is drawn at once.

import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, writeFileSync, existsSync, statSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv.slice(2);

// name: the file, under root. url: the page. theme: light or dark.
// clip: a CSS selector to take just what it matches (all of it, with `pad`
// around); otherwise the top of the page, at the window's size. click: a
// selector to click first (to open a menu, say), then `wait` milliseconds. Images in
// content/screenshots/ are WebP; the README's and the gallery's are PNG.
const W = 1200, H = 750;
const shots = [];
const both = (name, url, opts = {}) => {
  shots.push({ name: `content/screenshots/${name}.webp`, url, ...opts });
  shots.push({ name: `content/screenshots/${name}-ar.webp`, url: "/ar" + url, ...opts });
};
both("home-light", "/", { theme: "light" });
both("hero-light", "/", { theme: "light", clip: ".zt-hero" });
both("post-light", "/blog/markdown/", { theme: "light" });
both("post-dark", "/blog/markdown/", { theme: "dark" });
both("header", "/blog/", { clip: ".al-site-header", pad: 0 });
both("menu-group", "/landing/", { click: ".zt-menu-group__toggle", clip: ".al-site-header, .zt-menu-group__menu", pad: 0, height: 560 });
both("menu-folded", "/landing/", { click: ".al-site-header__toggle", clip: ".al-site-header", pad: 0, width: 420, height: 900, scale: 2 });
both("footer", "/about/", { clip: ".al-footer", tight: true, pad: 16 });
both("blog", "/blog/");
both("pagination", "/blog/", { clip: ".zt-pagination", pad: 24 });
both("projects", "/projects/");
both("search", "/search/?q=pattern");
both("landing", "/landing/", { height: 1100 });
both("toc", "/docs/configuration/");
// Pricing: monthly in English, yearly (the switch at work) in Arabic.
shots.push({ name: "content/screenshots/pricing.webp", url: "/landing/", clip: ".zt-block--pricing", pad: 0 });
shots.push({ name: "content/screenshots/pricing-yearly-ar.webp", url: "/ar/landing/", click: '.zt-block--pricing input[value="yearly"]', clip: ".zt-block--pricing", pad: 0 });
both("team", "/landing/", { clip: ".zt-block--team", pad: 0 });
both("contact", "/contact/", { height: 1300 });
both("form-errors", "/contact/", { click: "#form-form [type=submit]", clip: ".zt-block--form", pad: 0 });
both("offices", "/contact/", { click: ".zt-office [data-map-show]", clip: ".zt-block--offices", pad: 0, wait: 2500 });
both("resume", "/resume/", { height: 1500 });
both("footnotes", "/blog/markdown/", { clip: ".footnotes", pad: 16 });
// The components post's gallery: its own names, as JPEG.
shots.push({ name: "content/blog/components/1-home-light.jpg", url: "/", theme: "light" });
shots.push({ name: "content/blog/components/2-home-dark.jpg", url: "/", theme: "dark" });
shots.push({ name: "content/blog/components/3-arabic.jpg", url: "/ar/", theme: "light" });
shots.push({ name: "content/blog/components/4-post.jpg", url: "/blog/markdown/", theme: "light" });
// The demo résumé's PDF: the page, printed (its print styles at work).
shots.push({ name: "content/resume/lina-haddad.pdf", url: "/resume/" });
shots.push({ name: "content/resume/lina-haddad-ar.pdf", url: "/ar/resume/" });
// The README's, and the two halves of the gallery's.
shots.push({ name: "screenshots/light.png", url: "/", theme: "light", width: 1280, height: 800 });
shots.push({ name: "screenshots/dark.png", url: "/ar/", theme: "dark", width: 1280, height: 800 });
shots.push({ name: "screenshot-light.tmp.png", url: "/landing/", theme: "light", width: 1000, height: 1000, scale: 1 });
shots.push({ name: "screenshot-dark.tmp.png", url: "/ar/landing/", theme: "dark", width: 1000, height: 1000, scale: 1 });

const todo = only.length ? shots.filter((s) => only.some((o) => s.name.split("/").pop().startsWith(o))) : shots;

// ---- build and serve the site ----------------------------------------------------------------

const out = mkdtempSync(join(tmpdir(), "arabesque-shots-"));
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = join(out, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) { res.writeHead(404); res.end(); return; }
  const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml" };
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;
execFileSync("zola", ["build", "--base-url", base, "--output-dir", out, "--force"], { cwd: root, stdio: "inherit" });

// ---- the browser -----------------------------------------------------------------------------

const chromePath = process.env.CHROME ?? [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find(existsSync);
if (!chromePath) throw new Error("No Chrome found: set CHROME to its path.");
const profile = mkdtempSync(join(tmpdir(), "arabesque-chrome-"));
const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "--no-first-run", "--no-default-browser-check", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((ok, fail) => {
  let err = "";
  chrome.stderr.on("data", (d) => { err += d; const m = err.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  chrome.on("exit", () => fail(new Error("Chrome exited:\n" + err)));
});

const ws = new WebSocket(wsUrl);
await new Promise((ok) => ws.addEventListener("open", ok, { once: true }));
let id = 0;
const waiting = new Map();
const listeners = [];
ws.addEventListener("message", ({ data }) => {
  const msg = JSON.parse(data);
  if (msg.id && waiting.has(msg.id)) {
    const { ok, fail } = waiting.get(msg.id); waiting.delete(msg.id);
    msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
  } else listeners.forEach((l) => l(msg));
});
const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
  const n = ++id; waiting.set(n, { ok, fail });
  ws.send(JSON.stringify({ id: n, method, params, sessionId }));
});
const once = (method, sessionId) => new Promise((ok) => {
  const l = (msg) => { if (msg.method === method && msg.sessionId === sessionId) { listeners.splice(listeners.indexOf(l), 1); ok(msg); } };
  listeners.push(l);
});

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const page = (method, params) => send(method, params, sessionId);
await page("Page.enable");
await page("Runtime.enable");

for (const shot of todo) {
  const width = shot.width ?? W, height = shot.height ?? H, scale = shot.scale ?? 1.5;
  await page("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });
  await page("Emulation.setEmulatedMedia", { features: [
    { name: "prefers-color-scheme", value: shot.theme ?? "light" },
    { name: "prefers-reduced-motion", value: "reduce" },
  ] });
  const loaded = once("Page.loadEventFired", sessionId);
  await page("Page.navigate", { url: base + shot.url });
  await loaded;
  // The fonts, the script's work (search, the pattern), then a moment more.
  await page("Runtime.evaluate", { expression: "document.fonts.ready.then(() => new Promise(r => setTimeout(r, 600)))", awaitPromise: true });
  if (shot.click) await page("Runtime.evaluate", { expression: `document.querySelector(${JSON.stringify(shot.click)}).click(); new Promise(r => setTimeout(r, ${shot.wait ?? 300}))`, awaitPromise: true });

  // Never captureBeyondViewport: right to left, it shifts the page. To
  // take an element below the fold, the window grows to the whole page.
  let clip = { x: 0, y: 0, width, height, scale: 1 };
  if (shot.clip) {
    const pad = shot.pad ?? 0;
    const { result: full } = await page("Runtime.evaluate", { returnByValue: true, expression: "document.documentElement.scrollHeight" });
    await page("Emulation.setDeviceMetricsOverride", { width, height: Math.max(height, full.value), deviceScaleFactor: scale, mobile: false });
    // tight: to the element's children, not its own padding.
    const { result } = await page("Runtime.evaluate", { returnByValue: true, expression: `(() => {
      const els = [...document.querySelectorAll(${JSON.stringify(shot.clip)})]; if (!els.length) return null;
      const rects = els.map(el => {
        const r = el.getBoundingClientRect();
        if (!${!!shot.tight}) return r;
        const kids = [...el.children].map(c => c.getBoundingClientRect()).filter(k => k.height);
        return { left: r.left, right: r.right, top: Math.min(...kids.map(k => k.top)), bottom: Math.max(...kids.map(k => k.bottom)) };
      });
      const left = Math.min(...rects.map(r => r.left)), right = Math.max(...rects.map(r => r.right));
      const top = Math.min(...rects.map(r => r.top)), bottom = Math.max(...rects.map(r => r.bottom));
      return { x: left, y: top, width: right - left, height: bottom - top }; })()` });
    if (!result.value) throw new Error(`${shot.name}: nothing matches ${shot.clip} on ${shot.url}`);
    const r = result.value;
    const x = Math.max(0, r.x - pad);
    clip = { x, y: Math.max(0, r.y - pad), width: Math.min(width - x, r.width + 2 * pad), height: r.height + 2 * pad, scale: 1 };
  }
  const ext = extname(shot.name).slice(1);
  if (ext === "pdf") {
    const { data } = await page("Page.printToPDF", { printBackground: true, paperWidth: 8.27, paperHeight: 11.69, marginTop: 0.6, marginBottom: 0.6, marginLeft: 0.6, marginRight: 0.6 });
    writeFileSync(join(root, shot.name), Buffer.from(data, "base64"));
    console.log("  " + shot.name);
    continue;
  }
  const format = ext === "jpg" ? "jpeg" : ext;
  const { data } = await page("Page.captureScreenshot", { format, quality: format === "png" ? undefined : 82, clip });
  writeFileSync(join(root, shot.name), Buffer.from(data, "base64"));
  console.log("  " + shot.name);
}

// The gallery's: light and dark side by side, 2000 by 1000.
const halves = ["screenshot-light.tmp.png", "screenshot-dark.tmp.png"].map((f) => join(root, f));
if (halves.every(existsSync)) {
  execFileSync("magick", [...halves, "+append", join(root, "screenshot.png")]);
  halves.forEach((f) => rmSync(f));
  console.log("  screenshot.png");
}

ws.close();
chrome.kill();
server.close();
rmSync(out, { recursive: true, force: true });
rmSync(profile, { recursive: true, force: true });
