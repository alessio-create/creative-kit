# Meme

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Costs you, leaves you](CN-073-costs-you-leaves-you.md) · [Where we meet →](CN-075-where-we-meet.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-074.png" alt="Meme, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-074-9x16.png" alt="Meme, 9:16" width="100%"></td>
</tr></table>

**CN-074** · Contrast · single image · evidence B

Your own picture with a top line and a bottom line. Use it for humour that makes a point your audience recognises.

> **Must be real:** your own picture

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Memes are made to be sent, which drives Instagram reach, and they match TikTok’s culture; Pinterest users search for ideas, not jokes.

Sources: [1](https://runneth.com/library/formats/meme) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Top line * | `top` | 50 | Me sending the quote |
| Bottom line * | `bottom` | 60 | The client opening it three weeks later |
| Picture | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-074",
  "values": {
    "top": "Me sending the quote",
    "bottom": "The client opening it three weeks later"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-074', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-074.png' });
```
