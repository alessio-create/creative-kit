# Expectation, reality

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Who it is for](CN-070-who-it-is-for.md) · [If you wait →](CN-072-if-you-wait.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-071.png" alt="Expectation, reality, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-071-9x16.png" alt="Expectation, reality, 9:16" width="100%"></td>
</tr></table>

**CN-071** · Contrast · single image · evidence B

Expectation on one side, reality on the other. Use it for a relatable joke about your field.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Relatable humour gets sent, the reach signal Mosseri names, and fits TikTok’s culture; Pinterest users save ideas, not jokes.

Sources: [1](https://runneth.com/library/formats/meme) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Expectation * | `e` | 70 | I send the quote and they reply. |
| Reality * | `r` | 70 | Three follow-ups and an “I’ll get back to you.” |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-071",
  "values": {
    "e": "I send the quote and they reply.",
    "r": "Three follow-ups and an “I’ll get back to you.”"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-071', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-071.png' });
```
