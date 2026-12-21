# One step

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Cover of a guide](CN-095-cover-of-a-guide.md) · [Save this post →](CN-097-save-this-post.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-096.png" alt="One step, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-096-9x16.png" alt="One step, 9:16" width="100%"></td>
</tr></table>

**CN-096** · Teach · single image · evidence B

A numbered step with a title, text and what comes next. Use it as a page inside a teaching carousel.

> **Must be real:** a page inside a guide

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Body pages carry the value in Instagram and LinkedIn carousels; alone in a Story or as a Pin, a step without the rest makes no sense.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Number * | `n` | 2 | 1 |
| Title * | `title` | 40 | Put the price at the top |
| Text * | `body` | 120 | It’s the first thing people look for. If it’s missing, they assume the worst. |
| What comes next | `next` | 34 | Next: the deadline |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-096",
  "values": {
    "n": "1",
    "title": "Put the price at the top",
    "body": "It’s the first thing people look for. If it’s missing, they assume the worst.",
    "next": "Next: the deadline"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-096', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-096.png' });
```
