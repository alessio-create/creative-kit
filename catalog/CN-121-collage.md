# Collage

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Feature callouts](CN-120-feature-callouts.md) · [Photo before / after →](CN-122-photo-before-after.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-121.png" alt="Collage, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-121-9x16.png" alt="Collage, 9:16" width="100%"></td>
</tr></table>

**CN-121** · Product · single image · evidence A

Several photos in one frame with captions and a headline. Use it to show range: variants, uses or moments.

> **Must be real:** your own photos, with rights

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

In a Pinterest brand-lift study, collage ads beat every other format Bobbi Brown tested; LinkedIn’s audience has little use for a mood board.

Sources: [1](https://business.pinterest.com/en-au/success-stories/bobbi-brown-collage-ads/) · [2](https://runneth.com/library/formats/collage)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Main picture | `img1` | picture | – |
| Second picture | `img2` | picture | – |
| Third picture | `img3` | picture | – |
| Caption 1 | `c1` | 24 | The new box |
| Caption 2 | `c2` | 24 | How to use it |
| Caption 3 | `c3` | 24 | The full colour range |
| Headline * | `headline` | 44 | Everything that’s new this season |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-121",
  "values": {
    "c1": "The new box",
    "c2": "How to use it",
    "c3": "The full colour range",
    "headline": "Everything that’s new this season"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-121', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-121.png' });
```
