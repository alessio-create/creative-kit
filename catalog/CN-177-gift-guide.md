# Gift guide

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Event recap](CN-176-event-recap.md) · [A day behind the scenes →](CN-178-a-day-behind-the-scenes.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-177.png" alt="Gift guide, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-177-9x16.png" alt="Gift guide, 9:16" width="100%"></td>
</tr></table>

**CN-177** · Offer · single image · evidence C

Four gifts with photos and current prices under a title. Use it for a seasonal gift guide of products in stock.

> **Must be real:** real products in stock, prices current, the “under” price true for all

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Gift guides are planning content people save on Pinterest and shop from on Instagram and Facebook; LinkedIn is not a gift-shopping feed.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Gifts for the one who works from home |
| Line under | `sub` | 40 | All under € [price] |
| Gift 1 * | `g1` | 24 | Desk lamp, small |
| Price 1 * | `p1` | 10 | € [price] |
| Gift 1 photo | `img1` | picture | – |
| Gift 2 * | `g2` | 24 | Stoneware mug |
| Price 2 * | `p2` | 10 | € [price] |
| Gift 2 photo | `img2` | picture | – |
| Gift 3 * | `g3` | 24 | Linen notebook |
| Price 3 * | `p3` | 10 | € [price] |
| Gift 3 photo | `img3` | picture | – |
| Gift 4 * | `g4` | 24 | Wool desk mat |
| Price 4 * | `p4` | 10 | € [price] |
| Gift 4 photo | `img4` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-177",
  "values": {
    "title": "Gifts for the one who works from home",
    "sub": "All under € [price]",
    "g1": "Desk lamp, small",
    "p1": "€ [price]",
    "g2": "Stoneware mug",
    "p2": "€ [price]",
    "g3": "Linen notebook",
    "p3": "€ [price]",
    "g4": "Wool desk mat",
    "p4": "€ [price]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-177', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-177.png' });
```
