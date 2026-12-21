# Checkerboard

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Reasons why, with the product](CN-124-reasons-why-with-the-product.md) · [Photo with story captions →](CN-126-photo-with-story-captions.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-125.png" alt="Checkerboard, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-125-9x16.png" alt="Checkerboard, 9:16" width="100%"></td>
</tr></table>

**CN-125** · Product · single image · evidence B

A grid that alternates pictures and short text cells. Use it to pack several proof points into one static.

> **Must be real:** real photos, true claims

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

The checkerboard packs carousel-style proof into one Meta static; its small cells do not survive 9:16.

Sources: [1](https://www.admetrics.io/post/five-static-ad-formats-outperforming-video-in-2026) · [2](https://runneth.com/library/formats/grid-swap)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline | `headline` | 36 | A chair that fits small flats |
| Picture 1 | `img1` | picture | – |
| Picture 2 | `img2` | picture | – |
| Text cell 1 * | `t1` | 40 | Folds flat behind a door |
| Text cell 2 * | `t2` | 40 | Opens with one hand |
| Text cell 3 (when there is no picture 2) | `t3` | 40 | Holds its shape for years |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-125",
  "values": {
    "headline": "A chair that fits small flats",
    "t1": "Folds flat behind a door",
    "t2": "Opens with one hand",
    "t3": "Holds its shape for years"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-125', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-125.png' });
```
