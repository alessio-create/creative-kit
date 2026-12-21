# Places left

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Early price](CN-080-early-price.md) · [Free trial →](CN-082-free-trial.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-081.png" alt="Places left, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-081-9x16.png" alt="Places left, 9:16" width="100%"></td>
</tr></table>

**CN-081** · Offer · single image · evidence C

A big number of places left and a button. Use it when seats are really limited.

> **Must be real:** only the real number

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Real scarcity suits the urgency of Stories; Pins live on after the places are gone, and TikTok users rarely book seats from a banner.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 24 | Places left |
| Number * | `number` | 3 | — |
| Line | `line` | 80 | We work with every client in person, so places are few. |
| Button | `cta` | 22 | Book yours |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-081",
  "values": {
    "label": "Places left",
    "number": "—",
    "line": "We work with every client in person, so places are few.",
    "cta": "Book yours"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-081', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-081.png' });
```
