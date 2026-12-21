// A filled concept → PNG. One headless browser stays open for the whole process (Chrome, else Edge), so a render
// costs a page, not a browser start. Used by the MCP server, the examples and the check.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as lib from '../dist/lib.mjs';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..').replace(/\\/g, '/');
// An installed Chrome first (a half-installed Edge update once made msedge.exe exit without drawing), then Edge,
// then Chromium. None found: Playwright's own Chromium (`npx playwright install chromium`).
const BROWSER = [process.env.BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].find((p) => p && existsSync(p));
const FONTS = lib.fontFaces(readdirSync(join(ROOT, 'fonts')), pathToFileURL(join(ROOT, 'fonts')).href);
export { lib };

let open; // the browser, launched at the first render
export const browser = () => (open ??= chromium.launch({ ...(BROWSER ? { executablePath: BROWSER } : {}), headless: true }).catch((e) => {
  open = undefined;
  throw BROWSER ? e : new Error('No Chrome, Edge or Chromium found. Run `npx playwright install chromium`, or set BROWSER_PATH.');
}));
export async function close() { if (open) { const b = await open.catch(() => null); open = undefined; await b?.close(); } }

/** A local picture path becomes a file:// address, so concepts can show it; web addresses and data: stay as they are. */
const picture = (v) => (/^(https?:|data:|file:)/.test(v) || !v ? v : pathToFileURL(resolve(v)).href);

/** Renders one creative to `out` (a .png path). Only the words given are drawn. Returns the absolute path. Throws with what to fix. */
export async function render({ id, values = {}, brand, format = '1:1', out, page, pages, point }) {
  const c = lib.find(id);
  if (!c) throw new Error(`No concept ${id}. list_concepts gives the ids.`);
  const bad = lib.problems(c, values);
  if (bad.length) throw new Error(`${c.id} ${c.name}: ${bad.join('; ')}`);
  const vals = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, c.slots.find((s) => s.key === k)?.image ? picture(String(v)) : String(v)]));
  const doc = lib.html({ id: c.id, values: vals, brand, format, fonts: FONTS, page, pages, point });
  const target = resolve(out);
  mkdirSync(dirname(target), { recursive: true });
  // A file:// page, so it may load the local fonts and pictures.
  const src = join(tmpdir(), `creative-${process.pid}-${Math.random().toString(36).slice(2, 10)}.html`);
  writeFileSync(src, doc);
  const tab = await (await browser()).newPage({ viewport: { width: lib.WIDTH, height: lib.STAGE[format].h } });
  try {
    await tab.goto(pathToFileURL(src).href, { waitUntil: 'load' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: target });
  } finally { await tab.close(); rmSync(src, { force: true }); }
  return target.replace(/\\/g, '/');
}
