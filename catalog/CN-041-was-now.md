# Was, now

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Wrong way, right way](CN-040-wrong-way-right-way.md) · [Note on the phone →](CN-042-note-on-the-phone.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-041.png" alt="Was, now, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-041-9x16.png" alt="Was, now, 9:16" width="100%"></td>
</tr></table>

**CN-041** · Contrast · single image · evidence A

Old price crossed out, new price, and why and until when. Use it for a real reduction with an end date.

> **Must be real:** real prices only

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Price anchors over-capture spend in Motion’s 2026 Meta benchmark and suit Stories urgency; LinkedIn is not a deals feed, and Pins outlive the sale.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics) · [2](https://runneth.com/library/hooks/tactics/price-anchor)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What it is * | `what` | 40 | Company website redesign |
| Price before * | `was` | 10 | € — |
| Price now * | `now` | 10 | € — |
| Why, until when * | `why` | 60 | For bookings made by Friday. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-041",
  "values": {
    "what": "Company website redesign",
    "was": "€ —",
    "now": "€ —",
    "why": "For bookings made by Friday."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-041', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-041.png' });
```
