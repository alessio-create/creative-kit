# News lower third

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Rating summary](CN-135-rating-summary.md) · [Billboard →](CN-137-billboard.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-136.png" alt="News lower third, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-136-9x16.png" alt="News lower third, 9:16" width="100%"></td>
</tr></table>

**CN-136** · Attention · single image · evidence B

A photo with a broadcast-style band, a tag and a ticker. Use it to make your own announcement feel like news.

> **Must be real:** your own news, no real broadcaster

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

The news look makes an announcement feel big in feed and Stories; on Pinterest news has no lasting value.

Sources: [1](https://runneth.com/library/formats/news-broadcast) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Photo | `photo` | picture | – |
| Tag * | `tag` | 12 | UPDATE |
| Channel (your brand) * | `channel` | 20 | Your brand |
| Headline * | `headline` | 70 | Our second workshop opens downtown |
| Ticker | `ticker` | 80 | Doors open [date] · Free coffee on day one |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-136",
  "values": {
    "tag": "UPDATE",
    "channel": "Your brand",
    "headline": "Our second workshop opens downtown",
    "ticker": "Doors open [date] · Free coffee on day one"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-136', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-136.png' });
```
