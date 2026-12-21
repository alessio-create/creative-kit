# Reply time

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Where the price goes](CN-101-where-the-price-goes.md) · [Command line →](CN-103-command-line.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-102.png" alt="Reply time, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-102-9x16.png" alt="Reply time, 9:16" width="100%"></td>
</tr></table>

**CN-102** · Trust · single image · evidence C

A big reply time and a line. Use it when fast answers are a real promise of your service.

> **Must be real:** only the time you really keep

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

One big promise reads in a glance in Stories and reassures Facebook’s local-service audience; it gives Pinterest and TikTok nothing to save or share.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 24 | We reply within |
| Time * | `time` | 12 | [time] |
| Line | `line` | 60 | On working days, from a real person. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-102",
  "values": {
    "label": "We reply within",
    "time": "[time]",
    "line": "On working days, from a real person."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-102', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-102.png' });
```
