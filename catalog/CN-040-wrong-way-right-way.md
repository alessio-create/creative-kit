# Wrong way, right way

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← From chaos to order](CN-039-from-chaos-to-order.md) · [Was, now →](CN-041-was-now.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-040.png" alt="Wrong way, right way, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-040-9x16.png" alt="Wrong way, right way, 9:16" width="100%"></td>
</tr></table>

**CN-040** · Contrast · single image · evidence B

Two panels: the wrong way and the right way to do something. Use it to correct a common mistake.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Do-and-don’t pairs teach fast and get saved and sent on Instagram and TikTok; they are useful but not special on the other feeds.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Wrong label * | `wrongLabel` | 14 | NOT LIKE THIS |
| Wrong way * | `wrong` | 60 | Starting work without a signed quote. |
| Right label * | `rightLabel` | 14 | LIKE THIS |
| Right way * | `right` | 60 | Putting what, when and how much in writing. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-040",
  "values": {
    "wrongLabel": "NOT LIKE THIS",
    "wrong": "Starting work without a signed quote.",
    "rightLabel": "LIKE THIS",
    "right": "Putting what, when and how much in writing."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-040', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-040.png' });
```
