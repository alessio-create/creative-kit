# Numbered point

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Cover](CS-001-cover.md) · [Centred point →](CS-003-centred-point.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-002.png" alt="Numbered point, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-002-9x16.png" alt="Numbered point, 9:16" width="100%"></td>
</tr></table>

**CS-002** · Attention · carousel slide · evidence B

A body slide with a numbered title and text. Use it for each point of a list carousel.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Numbered body slides carry the value in Instagram and LinkedIn carousels; alone in a Story or as a Pin, a single point lacks context.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/) · [3](https://buffer.com/resources/state-of-social-media-engagement-2026/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | You send it without a deadline |
| Text | `text` | 140 | A quote with no end date stays open forever. |
| Picture behind | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-002",
  "values": {
    "title": "You send it without a deadline",
    "text": "A quote with no end date stays open forever."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-002', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-002.png' });
```
