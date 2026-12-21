# Photo with caption strip

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Seamless edge](CS-011-seamless-edge.md) · [Step on the map →](CS-013-step-on-the-map.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-012.png" alt="Photo with caption strip, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-012-9x16.png" alt="Photo with caption strip, 9:16" width="100%"></td>
</tr></table>

**CS-012** · Trust · carousel slide · evidence B

A real photo with a solid caption strip, a place or date and a chip. Use it for photo stories inside a carousel.

> **Must be real:** your own photos, with rights and consent of anyone shown

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Photo carousels are Instagram’s original format and Facebook albums do well; on LinkedIn and Pinterest they are solid but not special.

Sources: [1](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Photo | `photo` | picture | – |
| Caption * | `caption` | 80 | Day 3: the first wall goes up |
| Place or date | `meta` | 40 | Workshop, east side · [date] |
| Chip | `tag` | 20 | Behind the scenes |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-012",
  "values": {
    "caption": "Day 3: the first wall goes up",
    "meta": "Workshop, east side · [date]",
    "tag": "Behind the scenes"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-012', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-012.png' });
```
