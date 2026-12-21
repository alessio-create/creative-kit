#!/usr/bin/env node
// The creatives library for agents: an MCP server over stdio (newline-delimited JSON-RPC 2.0), plain Node.
// Static social creative concepts + carousel slide layouts: list them, read one with its example image
// as a reference, render one filled with real words in a brand to PNG (1:1, 4:5, 9:16).
// Add it to Claude Code:  claude mcp add creatives -s user -- node <path to this repo>/scripts/mcp.mjs
// Logs go to stderr only: stdout is the protocol.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { close, lib, render, ROOT } from './render.mjs';

const log = (...a) => console.error('[creatives-mcp]', ...a);
const obj = (properties = {}, required = []) => ({ type: 'object', properties, required, additionalProperties: false });
const ID = { type: 'string', description: 'A concept id, e.g. CN-001 (single image) or CS-001 (carousel slide). list_concepts gives them.' };
const example = (id, tall) => join(ROOT, 'examples', `${id}${tall ? '-9x16' : ''}.png`).replace(/\\/g, '/');
const image = (path) => ({ type: 'image', data: readFileSync(path).toString('base64'), mimeType: 'image/png' });
const stamp = () => new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');

const RULES = 'Rules: only real facts in the words (a number needs its source in the source slot, a review or quote must be real and used with consent, a price must be the real price). '
  + 'Respect each slot\'s max characters. *Stars* around words mark them with the accent where the concept says "star to mark". '
  + 'Image slots take a local file path or an https address of a real picture or screenshot.';

const TOOLS = {
  list_concepts: {
    description: 'List the creative concepts: id, name, goal (Trust, Attention, Product, Contrast, Offer, Teach), kind (single image or carousel slide), a description of what it is for, its expected fit per channel (strong / good / weak on instagram, stories, facebook, linkedin, tiktok, pinterest: an expectation from docs/channels.md, not a measurement), note (what must be real) and its example image. Filter by goal, by a channel where it is expected to be strong, or by words. Read only.',
    input: obj({
      goal: { type: 'string', enum: lib.GOALS },
      strong_on: { type: 'string', enum: [...lib.CHANNELS], description: 'Only concepts expected to be strong on this channel.' },
      search: { type: 'string', description: 'Words to find in the name, note or description.' },
    }),
    run({ goal, strong_on, search }) {
      const words = (search || '').toLowerCase().split(/\s+/).filter(Boolean);
      return lib.ALL.map(lib.describe)
        .filter((d) => (!goal || d.goal === goal) && (!strong_on || d.channels?.[strong_on] === 'strong')
          && words.every((w) => `${d.name} ${d.note} ${d.description ?? ''}`.toLowerCase().includes(w)))
        .map(({ id, name, goal: g, kind, description, channels, why, evidence, note }) => ({ id, name, goal: g, kind, description, channels, why, evidence, note, example: example(id) }));
    },
  },
  get_concept: {
    description: 'Read one concept as a reference: its slots (key, label, max characters, example words, required, image), its note, the rules, and its example image (1:1, or 9:16 with tall). Read only.',
    input: obj({ id: ID, tall: { type: 'boolean', description: 'Show the 9:16 example instead of 1:1.' } }, ['id']),
    run({ id, tall }) {
      const c = lib.find(id);
      if (!c) throw new Error(`No concept ${id}. list_concepts gives the ids.`);
      return { parts: [{ ...lib.describe(c), examples: { '1:1': example(c.id), '9:16': example(c.id, true) }, rules: RULES }, image(example(c.id, tall))] };
    },
  },
  list_brands: {
    description: 'The built-in brands (Dark, Light, Editorial, Midnight, Paper, Forest, Bordeaux, Terminal) with their colours and font, and the fonts a custom brand can use. Read only.',
    input: obj(),
    run: () => ({ brands: lib.BRANDS.map(({ id, name, bg, ink, accent, font }) => ({ id, name, bg, ink, accent, font })), fonts: lib.FONT_IDS,
      custom: 'Pass brand as {"bg":"#ffffff","ink":"#111111","accent":"#ff5a1f","font":"inter","name":"Client"}: the other colours follow from these three.' }),
  },
  render_creative: {
    description: 'Draw one creative to PNG at its real size (1080 wide): a concept filled with your words, in a brand. Checks the words first and refuses with what to fix (unknown slot, required slot empty, too long). Only the words you give are drawn, never the examples. For a carousel call it once per slide with page and pages. Answers the PNG path and shows the image: look at it before using it. ' + RULES,
    input: obj({
      id: ID,
      values: { type: 'object', additionalProperties: { type: 'string' }, description: 'The words, by slot key (get_concept lists the slots).' },
      brand: { description: 'A built-in brand name (list_brands) or {bg, ink, accent, font, name}. Default Dark.', anyOf: [{ type: 'string' }, { type: 'object' }] },
      format: { type: 'string', enum: ['1:1', '4:5', '9:16'], description: 'Default 1:1. 9:16 keeps everything inside the Stories/Reels safe zone.' },
      out: { type: 'string', description: 'Where to save the PNG (absolute path). Default <this repo>/out/<id>-<time>.png' },
      page: { type: 'number', description: 'In a carousel: this slide\'s number.' },
      pages: { type: 'number', description: 'In a carousel: how many slides.' },
    }, ['id', 'values']),
    write: true,
    async run({ id, values = {}, brand, format = '1:1', out, page, pages }) {
      const path = await render({ id, values, brand, format, page, pages, out: out || join(ROOT, 'out', `${id.toUpperCase()}-${format.replace(':', 'x')}-${stamp()}.png`) });
      return { parts: [`Saved ${path}`, image(path)] };
    },
  },
};

const send = (o) => process.stdout.write(JSON.stringify(o) + '\n');
const reply = (id, result) => send({ jsonrpc: '2.0', id, result });
const fail = (id, code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });
const content = (r) => (r?.parts ?? [r]).map((x) => (x && x.type === 'image' ? x : { type: 'text', text: typeof x === 'string' ? x : JSON.stringify(x, null, 1) }));

async function handle(m) {
  const { id, method, params = {} } = m, isReq = id !== undefined && id !== null;
  if (method === 'initialize') return reply(id, { protocolVersion: params.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'creatives', version: '0.1.0' } });
  if (!isReq) return; // notifications: no reply
  if (method === 'ping') return reply(id, {});
  if (method === 'tools/list') return reply(id, { tools: Object.entries(TOOLS).map(([name, t]) => ({ name, description: t.description, inputSchema: t.input, annotations: t.write ? { readOnlyHint: false, destructiveHint: false } : { readOnlyHint: true } })) });
  if (method === 'tools/call') {
    const t = TOOLS[params.name];
    if (!t) return fail(id, -32602, `Unknown tool: ${params.name}`);
    try { return reply(id, { content: content(await t.run(params.arguments || {})) }); }
    catch (e) { return reply(id, { content: [{ type: 'text', text: e.message }], isError: true }); }
  }
  return fail(id, -32601, `Method not found: ${method}`);
}

createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return fail(null, -32700, 'Parse error'); }
  handle(m).catch((e) => { log(e.stack || e); if (m.id != null) fail(m.id, -32603, String(e.message || e)); });
}).on('close', () => close().finally(() => process.exit(0)));
log(`ready, ${lib.ALL.length} concepts`);
