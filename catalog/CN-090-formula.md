# Formula

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Cheat sheet](CN-089-cheat-sheet.md) · [Pyramid →](CN-091-pyramid.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-090.png" alt="Formula, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-090-9x16.png" alt="Formula, 9:16" width="100%"></td>
</tr></table>

**CN-090** · Teach · single image · evidence C

First plus second equals the result, with a line. Use it to compress an idea into a memorable equation.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

A formula is a compact framework people share on Instagram and LinkedIn; solid but less distinctive elsewhere.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| First * | `one` | 26 | Fast reply |
| Second * | `two` | 26 | Clear price |
| Result * | `sum` | 26 | Signed client |
| Line | `line` | 50 | Everything else is extra. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-090",
  "values": {
    "one": "Fast reply",
    "two": "Clear price",
    "sum": "Signed client",
    "line": "Everything else is extra."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-090', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-090.png' });
```
