# Marked sentence

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Giant stat + source](CN-001-giant-stat-source.md) · [App behind the headline →](CN-003-app-behind-the-headline.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-002.png" alt="Marked sentence, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-002-9x16.png" alt="Marked sentence, 9:16" width="100%"></td>
</tr></table>

**CN-002** · Attention · single image · evidence A

One sentence with a few words marked in the accent colour. Use it for a sharp claim or hook that needs no picture.

> **Must be real:** star to mark

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Text-only statics led Motion’s 2026 Meta benchmark by hit rate, so it suits Instagram and Facebook; Pinterest searchers look for visual ideas, not slogans.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types) · [2](https://runneth.com/library/formats/text-overlay)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Sentence, *marked words* * | `sentence` | 90 | Your site isn’t *slow*. It’s *silent*. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-002",
  "values": {
    "sentence": "Your site isn’t *slow*. It’s *silent*."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-002', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-002.png' });
```
