# Cover

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Take the quiz](CN-180-take-the-quiz.md) · [Numbered point →](CS-002-numbered-point.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-001.png" alt="Cover, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-001-9x16.png" alt="Cover, 9:16" width="100%"></td>
</tr></table>

**CS-001** · Attention · carousel slide · evidence B

The first slide of a carousel: a label, a title and a swipe line over a picture. Use it to open any carousel.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Carousels earn the highest median engagement on Instagram and LinkedIn (Buffer 2026) and the cover earns the swipe; a swipe cue means nothing in Stories.

Sources: [1](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips) · [2](https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-to-improve-reach/730232/) · [3](https://buffer.com/resources/state-of-social-media-engagement-2026/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label | `label` | 28 | For freelancers |
| Title * | `title` | 70 | 3 mistakes that lose you a quote |
| Swipe line | `swipe` | 16 | Swipe → |
| Picture behind | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-001",
  "values": {
    "label": "For freelancers",
    "title": "3 mistakes that lose you a quote",
    "swipe": "Swipe →"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-001', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-001.png' });
```
