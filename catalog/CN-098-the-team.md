# The team

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Save this post](CN-097-save-this-post.md) · [In the press →](CN-099-in-the-press.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-098.png" alt="The team, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-098-9x16.png" alt="The team, 9:16" width="100%"></td>
</tr></table>

**CN-098** · Trust · single image · evidence C

Three names and roles under a title. Use it to introduce your team.

> **Must be real:** real names and roles

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A team page builds trust with LinkedIn buyers of services; names and roles are small in Stories and of no interest on TikTok or Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 36 | Who works on your project |
| Name 1 * | `n1` | 26 | Alex Morgan |
| Role 1 * | `r1` | 24 | Strategy |
| Name 2 | `n2` | 26 | Sam Lee |
| Role 2 | `r2` | 24 | Design |
| Name 3 | `n3` | 26 | Jordan Reed |
| Role 3 | `r3` | 24 | Development |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-098",
  "values": {
    "title": "Who works on your project",
    "n1": "Alex Morgan",
    "r1": "Strategy",
    "n2": "Sam Lee",
    "r2": "Design",
    "n3": "Jordan Reed",
    "r3": "Development"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-098', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-098.png' });
```
