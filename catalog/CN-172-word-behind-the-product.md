# Word behind the product

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Sign on a stick](CN-171-sign-on-a-stick.md) · [How-to card →](CN-173-how-to-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-172.png" alt="Word behind the product, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-172-9x16.png" alt="Word behind the product, 9:16" width="100%"></td>
</tr></table>

**CN-172** · Product · single image · evidence A

A huge word behind a cut-out of your product, with a headline and button. Use it for a bold product ad with one idea.

> **Must be real:** a cut-out photo of the real product (transparent PNG)

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Product image with text ranked second in Motion’s 2026 Meta asset data and the bold word reads in a Story; LinkedIn rarely sells consumer goods.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types) · [2](https://runneth.com/library/formats/product-image)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Big word * | `word` | 10 | QUIET |
| Headline * | `headline` | 60 | The desk fan you forget is on. |
| Button | `cta` | 20 | Shop the fan |
| Cut-out product photo | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-172",
  "values": {
    "word": "QUIET",
    "headline": "The desk fan you forget is on.",
    "cta": "Shop the fan"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-172', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-172.png' });
```
