# Billboard

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← News lower third](CN-136-news-lower-third.md) · [Don’t buy this if… →](CN-138-don-t-buy-this-if.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-137.png" alt="Billboard, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-137-9x16.png" alt="Billboard, 9:16" width="100%"></td>
</tr></table>

**CN-137** · Attention · single image · evidence B

Your message on an outdoor billboard over a photo. Use it for a big statement or a launch.

> **Must be real:** an illustration, not a real campaign

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A billboard borrows the weight of a public statement and gets shared on Instagram; on Pinterest it is an ad with nothing to save.

Sources: [1](https://runneth.com/library/formats/billboard) · [2](https://marketingexamples.com/social/billboards)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| On the billboard * | `headline` | 60 | Your website is open on Sundays. Are you? |
| Brand line * | `brand` | 24 | yourbrand.com |
| Line under | `caption` | 70 | If we had a billboard, this is what it would say. |
| Background photo | `sky` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-137",
  "values": {
    "headline": "Your website is open on Sundays. Are you?",
    "brand": "yourbrand.com",
    "caption": "If we had a billboard, this is what it would say."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-137', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-137.png' });
```
