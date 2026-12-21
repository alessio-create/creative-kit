# Step on the map

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Photo with caption strip](CS-012-photo-with-caption-strip.md) · [Recap →](CS-014-recap.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-013.png" alt="Step on the map, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-013-9x16.png" alt="Step on the map, 9:16" width="100%"></td>
</tr></table>

**CS-013** · Teach · carousel slide · evidence B

A track of all the step names with the current one lit, then the step. Use it in how-to carousels so readers know where they are.

> **Must be real:** the lit step is `now`, else the slide’s `point`

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A progress track helps long LinkedIn and Instagram how-tos; out of the sequence it is a Story or Pin without context.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Step names, split by ; * | `steps` | 90 | Brief;Price;Scope;Deadline;Send |
| Current step (else point) | `now` | 1 | – |
| Step title * | `title` | 60 | Write the price before anything else |
| Text | `text` | 160 | It anchors the rest of the page. Everything after it explains the number. |
| Tip | `tip` | 70 | Tip: one number, not a range. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-013",
  "values": {
    "steps": "Brief;Price;Scope;Deadline;Send",
    "title": "Write the price before anything else",
    "text": "It anchors the rest of the page. Everything after it explains the number.",
    "tip": "Tip: one number, not a range."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-013', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-013.png' });
```
