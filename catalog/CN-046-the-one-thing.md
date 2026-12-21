# The one thing

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Unpopular opinion](CN-045-unpopular-opinion.md) · [Receipt →](CN-047-receipt.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-046.png" alt="The one thing, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-046-9x16.png" alt="The one thing, 9:16" width="100%"></td>
</tr></table>

**CN-046** · Attention · single image · evidence A

A label and the one thing that matters most. Use it to focus a lesson or a priority into one line.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

One idea reads instantly in feed and Stories and fits LinkedIn advice posts; one line is rarely saved on Pinterest.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 26 | Just one thing |
| The thing * | `thing` | 110 | Fix only this and the rest improves: reply before everyone else. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-046",
  "values": {
    "label": "Just one thing",
    "thing": "Fix only this and the rest improves: reply before everyone else."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-046', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-046.png' });
```
