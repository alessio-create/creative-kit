# Giant stat + source

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[Marked sentence →](CN-002-marked-sentence.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-001.png" alt="Giant stat + source, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-001-9x16.png" alt="Giant stat + source, 9:16" width="100%"></td>
</tr></table>

**CN-001** · Trust · single image · evidence B

One big sourced number with a short claim under it. Use it when a single figure proves your point and you can name where it comes from.

> **Must be real:** source required

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A named-source number suits LinkedIn readers who judge claims; on TikTok a lone corporate figure reads as an ad.

Sources: [1](https://runneth.com/library/formats/statistic) · [2](https://www.foreplay.co/adlibrary/formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Number * | `stat` | 7 | XX% |
| Claim * | `claim` | 60 | of small businesses now use AI every week. |
| Source * | `source` | 80 | Source: publisher, year |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-001",
  "values": {
    "stat": "XX%",
    "claim": "of small businesses now use AI every week.",
    "source": "Source: publisher, year"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-001', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-001.png' });
```
