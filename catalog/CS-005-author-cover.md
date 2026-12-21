# Author cover

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Closing](CS-004-closing.md) · [Contents →](CS-006-contents.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-005.png" alt="Author cover, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-005-9x16.png" alt="Author cover, 9:16" width="100%"></td>
</tr></table>

**CS-005** · Attention · carousel slide · evidence B

A carousel cover with the author’s photo, name, role and a promise. Use it when the advice comes from a person, not a brand.

> **Must be real:** the person and their own photo, with consent; no page count

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Personal-profile carousels get more engagement than company ones (Metricool via Oktopost), so a face on the cover suits LinkedIn and Instagram; it is a cover, not a Story.

Sources: [1](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips) · [2](https://www.socialinsider.io/blog/linkedin-carousel/) · [3](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Promise, *marked words* * | `title` | 70 | How I write a quote *in 20 minutes* |
| Line under | `promise` | 60 | The 5-step routine I use with every client |
| Author name * | `name` | 30 | Alex Morgan |
| Author role | `role` | 40 | Freelance designer |
| Author photo | `headshot` | picture | – |
| Swipe line | `swipe` | 16 | Swipe |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-005",
  "values": {
    "title": "How I write a quote *in 20 minutes*",
    "promise": "The 5-step routine I use with every client",
    "name": "Alex Morgan",
    "role": "Freelance designer",
    "swipe": "Swipe"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-005', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-005.png' });
```
