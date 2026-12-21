# If you wait

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Expectation, reality](CN-071-expectation-reality.md) · [Costs you, leaves you →](CN-073-costs-you-leaves-you.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-072.png" alt="If you wait, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-072-9x16.png" alt="If you wait, 9:16" width="100%"></td>
</tr></table>

**CN-072** · Contrast · single image · evidence B

Today, then and in the end: what happens if nothing changes. Use it to show the cost of waiting.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Problem agitation suits considered B2B purchases on LinkedIn; a warning about delay gives Pinterest users nothing to save.

Sources: [1](https://runneth.com/library/formats/problem-agitation) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 26 | If you wait |
| Today * | `a` | 50 | Today: one enquiry left unanswered |
| Then * | `b` | 50 | In a month: it’s the norm |
| In the end * | `c` | 50 | In a year: they stop writing |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-072",
  "values": {
    "title": "If you wait",
    "a": "Today: one enquiry left unanswered",
    "b": "In a month: it’s the norm",
    "c": "In a year: they stop writing"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-072', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-072.png' });
```
