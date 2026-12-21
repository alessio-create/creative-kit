# One giant word

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Sticky note](CN-027-sticky-note.md) · [Clause under the highlighter →](CN-029-clause-under-the-highlighter.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-028.png" alt="One giant word, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-028-9x16.png" alt="One giant word, 9:16" width="100%"></td>
</tr></table>

**CN-028** · Attention · single image · evidence A

One word filling the frame, with a line under it. Use it as a bold hook or to name a theme.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Text-only statics lead Meta hit rates, and one word reads instantly in a Story; Pinterest needs an idea to save, not a word.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Word * | `word` | 12 | Unpaid. |
| Line * | `line` | 70 | The word nobody wants on the books. Avoid it by chasing early. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-028",
  "values": {
    "word": "Unpaid.",
    "line": "The word nobody wants on the books. Avoid it by chasing early."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-028', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-028.png' });
```
