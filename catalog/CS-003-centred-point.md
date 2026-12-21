# Centred point

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Numbered point](CS-002-numbered-point.md) · [Closing →](CS-004-closing.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-003.png" alt="Centred point, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-003-9x16.png" alt="Centred point, 9:16" width="100%"></td>
</tr></table>

**CS-003** · Attention · carousel slide · evidence B

A body slide with one centred title and text. Use it for a key statement or an answer inside a carousel.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A centred statement gives a carousel a beat of emphasis on Instagram and LinkedIn; out of the sequence it is a Story or Pin without context.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://buffer.com/resources/state-of-social-media-engagement-2026/)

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
  "id": "CS-003",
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
await render({ id: 'CS-003', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-003.png' });
```
