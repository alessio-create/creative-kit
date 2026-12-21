# Contents

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Author cover](CS-005-author-cover.md) · [Chapter divider →](CS-007-chapter-divider.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-006.png" alt="Contents, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-006-9x16.png" alt="Contents, 9:16" width="100%"></td>
</tr></table>

**CS-006** · Teach · carousel slide · evidence B

A contents slide listing up to six sections and the slide each starts on. Use it in long teaching carousels.

> **Must be real:** the slide numbers match the final order

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Long LinkedIn documents need a map, and 9 to 12 slides beat 6 to 8 there; a contents page is meaningless in a Story or on its own.

Sources: [1](https://www.socialinsider.io/blog/linkedin-carousel/) · [2](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips) · [3](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label | `label` | 16 | Inside |
| Title * | `title` | 40 | What this guide covers |
| Section 1 * | `i1` | 40 | Why quotes stall |
| Starts on slide | `p1` | 3 | 3 |
| Section 2 * | `i2` | 40 | The 5-step template |
| Starts on slide | `p2` | 3 | 4 |
| Section 3 * | `i3` | 40 | Three rewrites |
| Starts on slide | `p3` | 3 | 7 |
| Section 4 * | `i4` | 40 | What to send after |
| Starts on slide | `p4` | 3 | 9 |
| Section 5 | `i5` | 40 | A checklist to save |
| Starts on slide | `p5` | 3 | 11 |
| Section 6 | `i6` | 40 | – |
| Starts on slide | `p6` | 3 | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-006",
  "values": {
    "label": "Inside",
    "title": "What this guide covers",
    "i1": "Why quotes stall",
    "p1": "3",
    "i2": "The 5-step template",
    "p2": "4",
    "i3": "Three rewrites",
    "p3": "7",
    "i4": "What to send after",
    "p4": "9",
    "i5": "A checklist to save",
    "p5": "11"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-006', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-006.png' });
```
