# Rating summary

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Bar chart](CN-134-bar-chart.md) · [News lower third →](CN-136-news-lower-third.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-135.png" alt="Rating summary, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-135-9x16.png" alt="Rating summary, 9:16" width="100%"></td>
</tr></table>

**CN-135** · Trust · single image · evidence B

The average rating, the number of reviews and the spread of stars, dated. Use it when your platform ratings are strong and many.

> **Must be real:** figures copied from the platform, dated

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A rating summary answers “is this widely liked” for Facebook’s review-minded shoppers; TikTok and Pinterest users rarely check scores.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats) · [2](https://runneth.com/library/formats/social-proof-mashup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Average rating * | `rating` | 3 | — |
| Number of reviews * | `count` | 8 | [number] |
| Where * | `platform` | 24 | our shop page |
| 5-star reviews | `n5` | 7 | — |
| 4-star reviews | `n4` | 7 | — |
| 3-star reviews | `n3` | 7 | — |
| 2-star reviews | `n2` | 7 | — |
| 1-star reviews | `n1` | 7 | — |
| One short review | `quote` | 90 | [A real review, word for word.] |
| As of * | `asof` | 20 | As of [date] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-135",
  "values": {
    "rating": "—",
    "count": "[number]",
    "platform": "our shop page",
    "n5": "—",
    "n4": "—",
    "n3": "—",
    "n2": "—",
    "n1": "—",
    "quote": "[A real review, word for word.]",
    "asof": "As of [date]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-135', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-135.png' });
```
