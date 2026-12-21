# Photo with story captions

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Checkerboard](CN-125-checkerboard.md) · [Objection comment, answered →](CN-127-objection-comment-answered.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-126.png" alt="Photo with story captions, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-126-9x16.png" alt="Photo with story captions, 9:16" width="100%"></td>
</tr></table>

**CN-126** · Attention · single image · evidence B

A casual photo with native-looking text pills and a sticker. Use it when content should feel organic, not designed.

> **Must be real:** your photo; customer words only if real

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Native captions blend into Stories and TikTok, where low-polish posts do well; LinkedIn and Pinterest expect a cleaner look.

Sources: [1](https://runneth.com/library/formats/ugc-overlay) · [2](https://marketingexamples.com/ads/ugly) · [3](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Photo | `photo` | picture | – |
| Line 1 * | `l1` | 34 | I stopped carrying three chargers |
| Line 2 | `l2` | 34 | this one does all of them |
| Line 3 | `l3` | 34 | (even the laptop) |
| Sticker | `sticker` | 18 | real use |
| Handle | `handle` | 24 | @yourbrand |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-126",
  "values": {
    "l1": "I stopped carrying three chargers",
    "l2": "this one does all of them",
    "l3": "(even the laptop)",
    "sticker": "real use",
    "handle": "@yourbrand"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-126', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-126.png' });
```
