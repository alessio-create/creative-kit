// Draws every concept with its example words: examples/<id>.png (1:1, Dark) and examples/<id>-9x16.png,
// examples/index.html, docs/media/sheet.jpg (all of them in one picture) and then catalog/ (npm run catalog).
// Run: npm run examples
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { browser, close, lib, render, ROOT } from './render.mjs';

const out = join(ROOT, 'examples');
const t = Date.now();
for (const c of lib.ALL) {
  const values = lib.defaults(c);
  await render({ id: c.id, values, format: '1:1', out: join(out, `${c.id}.png`) });
  await render({ id: c.id, values, format: '9:16', out: join(out, `${c.id}-9x16.png`) });
}
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const cards = lib.ALL.map((c) => `<figure><img src="${c.id}.png" alt="${esc(c.name)}"><figcaption><b>${c.id}</b> ${esc(c.name)}<br><small>${c.goal}${c.note ? ' · ' + esc(c.note) : ''}</small></figcaption></figure>`).join('');
writeFileSync(join(out, 'index.html'), `<!doctype html><meta charset="utf-8"><title>creative-kit · ${lib.ALL.length} concepts</title>
<style>body{font:14px system-ui;margin:24px;background:#f4f4f2;color:#141414}h1{font-size:22px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px}figure{margin:0}img{width:100%;border-radius:6px;display:block}figcaption{margin-top:6px}small{color:#666}</style>
<h1>creative-kit · ${lib.ALL.length} concepts</h1><main>${cards}</main>`);
// The overview picture: 12 a row, captions off.
mkdirSync(join(ROOT, 'docs', 'media'), { recursive: true });
const tab = await (await browser()).newPage({ viewport: { width: 1800, height: 900 } });
await tab.goto(pathToFileURL(join(out, 'index.html')).href, { waitUntil: 'load' });
await tab.addStyleTag({ content: 'h1,figcaption{display:none}body{margin:12px;background:#0e0e10}main{grid-template-columns:repeat(12,1fr);gap:8px}' });
await tab.screenshot({ path: join(ROOT, 'docs', 'media', 'sheet.jpg'), fullPage: true, type: 'jpeg', quality: 78 });
await tab.close();
await close();
await import('./catalog.mjs'); // the browsable pages, from the same data
console.log(`${lib.ALL.length * 2} images + sheet in ${Math.round((Date.now() - t) / 1000)} s → ${out}`);
