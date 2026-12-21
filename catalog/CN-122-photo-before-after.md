# Photo before / after

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Collage](CN-121-collage.md) · [Price per day →](CN-123-price-per-day.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-122.png" alt="Photo before / after, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-122-9x16.png" alt="Photo before / after, 9:16" width="100%"></td>
</tr></table>

**CN-122** · Contrast · single image · evidence B

Two unretouched photos of the same subject, before and after, with labels. Use it when the change itself is the proof.

> **Must be real:** same subject, unretouched

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●● strong |

Shown change convinces people who suspect they have the problem, on Meta, TikTok and Pinterest alike; on LinkedIn it fits only visual services.

Sources: [1](https://runneth.com/library/formats/before-and-after) · [2](https://www.foreplay.co/adlibrary/formats) · [3](https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Before photo | `before` | picture | – |
| After photo | `after` | picture | – |
| Before label * | `beforeLabel` | 12 | Before |
| After label * | `afterLabel` | 12 | After |
| Headline * | `headline` | 60 | Same garage. One weekend. |
| Small print | `note` | 60 | Unretouched photos from a real project. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-122",
  "values": {
    "beforeLabel": "Before",
    "afterLabel": "After",
    "headline": "Same garage. One weekend.",
    "note": "Unretouched photos from a real project."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-122', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-122.png' });
```
