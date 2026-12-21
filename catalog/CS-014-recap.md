# Recap

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Step on the map](CS-013-step-on-the-map.md) · [Save and send →](CS-015-save-and-send.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-014.png" alt="Recap, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-014-9x16.png" alt="Recap, 9:16" width="100%"></td>
</tr></table>

**CS-014** · Teach · carousel slide · evidence B

A recap of up to six points from the slides before. Use it near the end of a carousel as the slide people save.

> **Must be real:** the points match the slides before; the ask goes on the closing slide

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

The recap is the slide people save, a top signal on Instagram; it also stands alone as a summary on LinkedIn and Pinterest, but is dense for a Story.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label | `label` | 14 | In short |
| Title * | `title` | 40 | The quote, in six moves |
| Point 1 * | `r1` | 60 | Price first, then the details |
| Point 2 * | `r2` | 60 | One end date, in bold |
| Point 3 * | `r3` | 60 | Scope as a short list |
| Point 4 | `r4` | 60 | One question to close |
| Point 5 | `r5` | 60 | Follow up once, on day 3 |
| Point 6 | `r6` | 60 | Keep the template for next time |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-014",
  "values": {
    "label": "In short",
    "title": "The quote, in six moves",
    "r1": "Price first, then the details",
    "r2": "One end date, in bold",
    "r3": "Scope as a short list",
    "r4": "One question to close",
    "r5": "Follow up once, on day 3",
    "r6": "Keep the template for next time"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-014', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-014.png' });
```
