# Two by two

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Yes or no](CN-092-yes-or-no.md) · [Message to copy →](CN-094-message-to-copy.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-093.png" alt="Two by two, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-093-9x16.png" alt="Two by two, 9:16" width="100%"></td>
</tr></table>

**CN-093** · Teach · single image · evidence C

A two-by-two matrix with axes and four labelled quadrants. Use it to sort options by two criteria.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Matrices are a staple of LinkedIn business frameworks; six labels shrink too much in 9:16 and feel like a lecture on TikTok.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 34 | Where to spend your time |
| Up * | `y` | 16 | Impact |
| Across * | `x` | 16 | Effort |
| High, low * | `a` | 20 | Do it now |
| High, high * | `b2` | 20 | Plan it |
| Low, low * | `c` | 20 | Delegate |
| Low, high * | `d` | 20 | Drop it |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-093",
  "values": {
    "title": "Where to spend your time",
    "y": "Impact",
    "x": "Effort",
    "a": "Do it now",
    "b2": "Plan it",
    "c": "Delegate",
    "d": "Drop it"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-093', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-093.png' });
```
