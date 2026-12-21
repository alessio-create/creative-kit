# From chaos to order

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Us and the others](CN-038-us-and-the-others.md) · [Wrong way, right way →](CN-040-wrong-way-right-way.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-039.png" alt="From chaos to order, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-039-9x16.png" alt="From chaos to order, 9:16" width="100%"></td>
</tr></table>

**CN-039** · Contrast · single image · evidence C

A scale from a chaotic end to an ordered end, with markers for now and after. Use it to show the shift your offer brings.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Transformation framing suits LinkedIn readers who run messy processes; Pinterest favours concrete visual ideas over abstract scales.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 60 | Where are your company’s files today? |
| Left end * | `from` | 14 | CHAOS |
| Right end * | `to` | 14 | ORDER |
| Marker, now * | `now` | 20 | Today |
| Marker, after * | `then` | 20 | In a month |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-039",
  "values": {
    "headline": "Where are your company’s files today?",
    "from": "CHAOS",
    "to": "ORDER",
    "now": "Today",
    "then": "In a month"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-039', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-039.png' });
```
