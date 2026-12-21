# Closing

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Centred point](CS-003-centred-point.md) · [Author cover →](CS-005-author-cover.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-004.png" alt="Closing, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-004-9x16.png" alt="Closing, 9:16" width="100%"></td>
</tr></table>

**CS-004** · Attention · carousel slide · evidence B

The last slide, with a title and a button. Use it to close a carousel with one ask.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

LinkedIn advises putting the main call to action on the final card; a closing slide alone does nothing in Stories or on Pinterest.

Sources: [1](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips) · [2](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Want the quote template? |
| Button | `button` | 40 | Comment QUOTE below |
| Picture behind | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-004",
  "values": {
    "title": "Want the quote template?",
    "button": "Comment QUOTE below"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-004', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-004.png' });
```
