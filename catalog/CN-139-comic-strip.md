# Comic strip

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Don’t buy this if…](CN-138-don-t-buy-this-if.md) · [Article excerpt →](CN-140-article-excerpt.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-139.png" alt="Comic strip, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-139-9x16.png" alt="Comic strip, 9:16" width="100%"></td>
</tr></table>

**CN-139** · Attention · single image · evidence B

Three panels with captions and speech bubbles. Use it to tell a problem-to-solution story without filming anyone.

> **Must be real:** your own pictures, no real people drawn

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

A story in panels earns attention and sends on Instagram; three panels shrink too far in 9:16.

Sources: [1](https://runneth.com/library/formats/comic-strip)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title | `title` | 30 | Monday at the studio |
| Caption 1 | `c1` | 24 | 9:00 |
| Caption 2 | `c2` | 24 | 9:05 |
| Caption 3 | `c3` | 24 | 9:06 |
| Bubble 1 * | `b1` | 60 | Where’s the final version of the logo? |
| Bubble 2 * | `b2` | 60 | Check final_final_v3… or v4? |
| Bubble 3 * | `b3` | 60 | Or open the project page. It’s the only one there. |
| Panel picture 1 | `img1` | picture | – |
| Panel picture 2 | `img2` | picture | – |
| Panel picture 3 | `img3` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-139",
  "values": {
    "title": "Monday at the studio",
    "c1": "9:00",
    "c2": "9:05",
    "c3": "9:06",
    "b1": "Where’s the final version of the logo?",
    "b2": "Check final_final_v3… or v4?",
    "b3": "Or open the project page. It’s the only one there."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-139', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-139.png' });
```
