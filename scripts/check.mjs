// The one check: talks to the MCP server as an agent would. Fails loudly if listing, reading, refusing or rendering breaks.
// Run: npm run check   (needs Chrome or Edge; renders one PNG into out/)
import { spawn } from 'node:child_process';
import { statSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createInterface } from 'node:readline';

const srv = spawn(process.execPath, [new URL('./mcp.mjs', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')], { stdio: ['pipe', 'pipe', 'inherit'] });
const waiting = new Map(); let n = 0;
createInterface({ input: srv.stdout }).on('line', (l) => { const m = JSON.parse(l); waiting.get(m.id)?.(m); });
const rpc = (method, params) => new Promise((ok) => { const id = ++n; waiting.set(id, ok); srv.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
const call = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;

assert.equal((await rpc('initialize', {})).result.serverInfo.name, 'creatives');
assert.deepEqual((await rpc('tools/list')).result.tools.map((t) => t.name), ['list_concepts', 'get_concept', 'list_brands', 'render_creative']);
const all = JSON.parse((await call('list_concepts', {})).content[0].text);
assert.equal(all.length, 200, '200 concepts');
const FITS = ['strong', 'good', 'weak'];
for (const c of all) {
  assert.ok(c.description && c.why && 'ABC'.includes(c.evidence), `${c.id} has description, why, evidence`);
  assert.deepEqual(Object.keys(c.channels).sort(), ['facebook', 'instagram', 'linkedin', 'pinterest', 'stories', 'tiktok'], `${c.id} rates all 6 channels`);
  assert.ok(Object.values(c.channels).every((v) => FITS.includes(v)), `${c.id} uses strong / good / weak`);
}
const onLinkedIn = JSON.parse((await call('list_concepts', { strong_on: 'linkedin' })).content[0].text);
assert.ok(onLinkedIn.length > 0 && onLinkedIn.length < all.length && onLinkedIn.every((c) => c.channels.linkedin === 'strong'), 'strong_on filters');
assert.equal(JSON.parse((await call('list_concepts', { goal: 'Offer' })).content[0].text).every((c) => c.goal === 'Offer'), true);
const one = await call('get_concept', { id: 'cn-001' });
assert.equal(JSON.parse(one.content[0].text).slots.find((s) => s.key === 'source').required, true);
assert.equal(one.content[1].type, 'image');
const refused = await call('render_creative', { id: 'CN-001', values: { stat: '42%' } });
assert.equal(refused.isError, true); assert.match(refused.content[0].text, /claim .*required/);
assert.equal((await call('render_creative', { id: 'CN-001', values: { stat: '1', claim: 'x', source: 'y', nope: 'z' } })).isError, true);
assert.match((await call('render_creative', { id: 'CN-001', values: { stat: '1', claim: 'x', source: 'y' }, brand: 'Pink' })).content[0].text, /Unknown brand/);
assert.match((await call('render_creative', { id: 'CN-001', values: { stat: '1', claim: 'x', source: 'y' }, brand: { bg: '#ffffff', ink: '#dddddd', accent: '#ff5a1f' } })).content[0].text, /contrast .* under the 4.5:1/);
const made = await call('render_creative', { id: 'CN-002', values: { sentence: 'Il check *passa*.' }, brand: { bg: '#ffffff', ink: '#111111', accent: '#ff5a1f', font: 'inter' }, format: '4:5' });
assert.ok(!made.isError, made.content[0].text);
const path = made.content[0].text.replace(/^Saved /, '');
assert.ok(statSync(path).size > 5000, 'a real PNG');
console.log(`ok: ${all.length} concepts with channel fit, read, 4 refusals, render → ${path}`);
srv.stdin.end();
