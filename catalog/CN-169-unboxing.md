# Unboxing

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Partnership announcement](CN-168-partnership-announcement.md) · [Flat lay →](CN-170-flat-lay.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-169.png" alt="Unboxing, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-169-9x16.png" alt="Unboxing, 9:16" width="100%"></td>
</tr></table>

**CN-169** · Product · single image · evidence A

A photo of the opened box with up to four things that come in it. Use it to show exactly what a buyer receives.

> **Must be real:** your own box and everything that really ships in it

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Unboxing is among the top visual formats in Motion’s 2026 Meta benchmark and is native to TikTok; LinkedIn is not where people open parcels.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats) · [2](https://runneth.com/library/formats/unboxing)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `sticker` | 20 | Just arrived |
| Headline * | `headline` | 60 | It arrived. Here’s what’s inside. |
| In the box 1 * | `i1` | 28 | The bottle, 750 ml |
| In the box 2 * | `i2` | 28 | A spare leak-proof lid |
| In the box 3 | `i3` | 28 | A cleaning brush |
| In the box 4 | `i4` | 28 | A handwritten thank-you card |
| Line under | `note` | 60 | Free returns for [n] days |
| Unboxing photo | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-169",
  "values": {
    "sticker": "Just arrived",
    "headline": "It arrived. Here’s what’s inside.",
    "i1": "The bottle, 750 ml",
    "i2": "A spare leak-proof lid",
    "i3": "A cleaning brush",
    "i4": "A handwritten thank-you card",
    "note": "Free returns for [n] days"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-169', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-169.png' });
```
