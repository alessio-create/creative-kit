# Pyramid

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Formula](CN-090-formula.md) · [Yes or no →](CN-092-yes-or-no.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-091.png" alt="Pyramid, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-091-9x16.png" alt="Pyramid, 9:16" width="100%"></td>
</tr></table>

**CN-091** · Teach · single image · evidence C

Three levels from base to top. Use it to show priorities or what must come first.

> **Must be real:** the base comes first

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A pyramid is a classic framework for LinkedIn’s planning audience; on TikTok a static diagram feels like a lecture.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 28 | Basics first |
| Top * | `top` | 18 | Selling |
| Middle * | `mid` | 24 | Being found |
| Base * | `base` | 30 | Knowing who you serve |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-091",
  "values": {
    "title": "Basics first",
    "top": "Selling",
    "mid": "Being found",
    "base": "Knowing who you serve"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-091', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-091.png' });
```
