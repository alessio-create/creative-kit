# Dictionary entry

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three steps](CN-011-three-steps.md) · [Myth and fact →](CN-013-myth-and-fact.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-012.png" alt="Dictionary entry, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-012-9x16.png" alt="Dictionary entry, 9:16" width="100%"></td>
</tr></table>

**CN-012** · Trust · single image · evidence C

A word laid out like a dictionary entry: word, kind, meaning, closing line. Use it to define a term your audience gets wrong.

> **Must be real:** one word explained

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

A definition is small teaching people save and share on Instagram and LinkedIn; the small dictionary type is hard to read in a few-second Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Word * | `word` | 18 | margin |
| Kind of word * | `kind` | 20 | noun |
| Meaning * | `meaning` | 120 | How much of each sale you keep once the cost of making and selling it is paid. |
| Closing line * | `line` | 40 | Revenue makes noise. Margin pays. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-012",
  "values": {
    "word": "margin",
    "kind": "noun",
    "meaning": "How much of each sale you keep once the cost of making and selling it is paid.",
    "line": "Revenue makes noise. Margin pays."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-012', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-012.png' });
```
