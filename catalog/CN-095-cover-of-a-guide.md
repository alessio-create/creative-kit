# Cover of a guide

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Message to copy](CN-094-message-to-copy.md) · [One step →](CN-096-one-step.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-095.png" alt="Cover of a guide, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-095-9x16.png" alt="Cover of a guide, 9:16" width="100%"></td>
</tr></table>

**CN-095** · Teach · single image · evidence B

The first slide of a carousel: label, title, line under it and a swipe cue. Use it to open a teaching carousel.

> **Must be real:** the first page of a carousel

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Carousels earn the highest median engagement on Instagram and LinkedIn (Buffer 2026), and TikTok photo mode swipes too; a swipe cue means nothing in Stories.

Sources: [1](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips) · [2](https://www.socialinsider.io/blog/linkedin-carousel/) · [3](https://buffer.com/resources/state-of-social-media-engagement-2026/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 18 | Guide |
| Title * | `title` | 70 | How to write a quote that gets signed |
| Under the title | `sub` | 60 | Step by step, with examples. |
| Swipe | `swipe` | 12 | Swipe |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-095",
  "values": {
    "label": "Guide",
    "title": "How to write a quote that gets signed",
    "sub": "Step by step, with examples.",
    "swipe": "Swipe"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-095', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-095.png' });
```
