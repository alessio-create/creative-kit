// Writes catalog/: the library as pages you browse on GitHub. An index, one page per goal and per channel (a grid of
// thumbnails), one for the carousel slides, and one page per creative. Generated from the library's own data, so it
// never drifts: run `npm run catalog` after changing a concept or its description (npm run examples runs it too).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { lib, ROOT } from './render.mjs';

const dir = join(ROOT, 'catalog');
const ALL = lib.ALL.map(lib.describe);
const CH = lib.CHANNEL_NAMES;
const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const page = (c) => `${c.id}-${slug(c.name)}.md`;
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/</g, '&lt;');
const fitOf = (c, fit) => Object.entries(CH).filter(([k]) => c.channels[k] === fit).map(([, n]) => n);
const strongLine = (c) => { const s = fitOf(c, 'strong'); return s.length ? `Strong on ${s.join(', ')}` : 'Good on most channels'; };
const goalPage = (g) => `goal-${slug(g)}.md`;
const chanPage = (k) => `strong-on-${slug(CH[k])}.md`;
/** The picture that stands for each goal on the index. */
const COVER = { Trust: 'CN-001', Attention: 'CN-002', Product: 'CN-120', Contrast: 'CN-006', Offer: 'CN-118', Teach: 'CN-150' };
const MARK = { strong: '●●●', good: '●●○', weak: '●○○' };

/** A grid of creatives, three to a row: picture, name, one line. */
const grid = (list) => {
  const cells = list.map((c) => `<td width="33%" valign="top"><a href="${page(c)}"><img src="../examples/${c.id}.png" alt="${esc(c.name)}" width="100%"></a><br><b><a href="${page(c)}">${esc(c.name)}</a></b> <sub>${c.id}</sub><br><sub>${esc(strongLine(c))}</sub></td>`);
  const rows = [];
  for (let i = 0; i < cells.length; i += 3) rows.push(`<tr>\n${cells.slice(i, i + 3).join('\n')}\n</tr>`);
  return `<table>\n${rows.join('\n')}\n</table>`;
};
const nav = (here) => `[Catalog](README.md) · ${lib.GOALS.map((g) => (here === g ? `**${g}**` : `[${g}](${goalPage(g)})`)).join(' · ')} · ${here === 'slides' ? '**Carousel slides**' : '[Carousel slides](carousel-slides.md)'}`;

rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const write = (f, s) => writeFileSync(join(dir, f), s.trim() + '\n');

// The index.
const byGoal = Object.fromEntries(lib.GOALS.map((g) => [g, ALL.filter((c) => c.goal === g)]));
write('README.md', `# The catalog

**${ALL.length} creatives** for social posts and ads: ${ALL.filter((c) => c.kind === 'single image').length} single images and ${ALL.filter((c) => c.kind === 'carousel slide').length} carousel slides. Open any one to see it in 1:1 and 9:16, what it is for, the channels it suits, the words it needs and how to render it.

[← Back to the kit](../README.md)

## By goal

What the creative has to do for the person who sees it.

<table>
${[0, 3].map((s) => `<tr>\n${lib.GOALS.slice(s, s + 3).map((g) => { const first = { id: COVER[g] }; return `<td width="33%" valign="top"><a href="${goalPage(g)}"><img src="../examples/${first.id}.png" alt="${g}" width="100%"></a><br><b><a href="${goalPage(g)}">${g}</a></b> · ${byGoal[g].length}<br><sub>${({ Trust: 'Proof, reviews, numbers with a source, who you are.', Attention: 'Stop the scroll: a hook, a question, a surprise.', Product: 'Show what it is and how it works.', Contrast: 'Before and after, us and them, myth and fact.', Offer: 'A price, a deal, a reason to act now.', Teach: 'Explain, list, chart: content people save.' })[g]}</sub></td>`; }).join('\n')}\n</tr>`).join('\n')}
</table>

## By channel

The creatives expected to be **strong** on each channel. These are expectations from [sourced rules](../docs/channels.md), not measurements: test them.

| Channel | Strong there |
|---|---|
${Object.keys(CH).map((k) => `| [${CH[k]}](${chanPage(k)}) | ${ALL.filter((c) => c.channels[k] === 'strong').length} |`).join('\n')}

## Carousel slides

[${ALL.filter((c) => c.kind === 'carousel slide').length} slide layouts](carousel-slides.md) for a carousel: covers, contents, steps, quiz, recap, save and send.

## Every creative, A to Z

${[...ALL].sort((a, b) => a.name.localeCompare(b.name)).map((c) => `[${esc(c.name)}](${page(c)})`).join(' · ')}
`);

// One page per goal, per channel, and the slides.
for (const g of lib.GOALS) write(goalPage(g), `# ${g}\n\n${nav(g)}\n\n${byGoal[g].length} creatives.\n\n${grid(byGoal[g])}`);
for (const k of Object.keys(CH)) {
  const list = ALL.filter((c) => c.channels[k] === 'strong');
  write(chanPage(k), `# Strong on ${CH[k]}\n\n[Catalog](README.md) · [How the channels are rated](../docs/channels.md)\n\n${list.length} creatives expected to be strong on ${CH[k]}. An expectation from sourced rules, not a measurement: test them.\n\n${grid(list)}`);
}
write('carousel-slides.md', `# Carousel slides\n\n${nav('slides')}\n\nLayouts for the slides of a carousel. Give each one \`page\` and \`pages\` to show where the reader is (3/8).\n\n${grid(ALL.filter((c) => c.kind === 'carousel slide'))}`);

// One page per creative.
ALL.forEach((c, i) => {
  const prev = ALL[i - 1], next = ALL[i + 1];
  const values = Object.fromEntries(c.slots.filter((s) => !s.image && s.example).map((s) => [s.key, s.example]));
  write(page(c), `# ${c.name}

${nav(c.kind === 'carousel slide' ? 'slides' : c.goal)}

${prev ? `[← ${esc(prev.name)}](${page(prev)})` : ''}${prev && next ? ' · ' : ''}${next ? `[${esc(next.name)} →](${page(next)})` : ''}

<table><tr>
<td width="62%" valign="top"><img src="../examples/${c.id}.png" alt="${esc(c.name)}, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/${c.id}-9x16.png" alt="${esc(c.name)}, 9:16" width="100%"></td>
</tr></table>

**${c.id}** · ${c.goal} · ${c.kind} · evidence ${c.evidence}

${c.description}

${c.note ? `> **Must be real:** ${c.note}\n` : ''}
## Where it is likely to work

| Channel | Expected fit |
|---|---|
${Object.entries(CH).map(([k, n]) => `| ${n} | ${MARK[c.channels[k]]} ${c.channels[k]} |`).join('\n')}

${c.why}${c.sources?.length ? `\n\nSources: ${c.sources.map((u, j) => `[${j + 1}](${u})`).join(' · ')}` : ''}

Evidence ${c.evidence}: ${({ A: 'data on this format from a platform or a large benchmark', B: 'a named format in practitioner libraries, with a stated reason', C: 'reasoned from the channel rules' })[c.evidence]}. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
${c.slots.map((s) => `| ${esc(s.label)}${s.required ? ' *' : ''} | \`${s.key}\` | ${s.image ? 'picture' : s.max} | ${esc(s.example) || '–'} |`).join('\n')}

\\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server \`creatives\`):

\`\`\`json
render_creative ${JSON.stringify({ id: c.id, values, brand: 'Dark', format: '4:5' }, null, 2)}
\`\`\`

Or from code:

\`\`\`js
await render({ id: '${c.id}', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/${c.id}.png' });
\`\`\`
`);
});
console.log(`catalog: ${readdirSync(dir).length} pages`);
