# Bar chart

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Incoming call](CN-133-incoming-call.md) · [Rating summary →](CN-135-rating-summary.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-134.png" alt="Bar chart, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-134-9x16.png" alt="Bar chart, 9:16" width="100%"></td>
</tr></table>

**CN-134** · Trust · single image · evidence B

Four bars from real data with a unit, one bar marked, and the source. Use it to compare values at a glance.

> **Must be real:** real data, named source

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A sourced chart gives LinkedIn readers proof they can judge; bar labels shrink in Stories and feel like a lecture on TikTok.

Sources: [1](https://runneth.com/library/formats/infographic) · [2](https://www.foreplay.co/adlibrary/formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Average wait for a first reply |
| Unit | `unit` | 10 | hours |
| Label 1 * | `l1` | 20 | Email |
| Value 1 (number) * | `v1` | 8 | [number] |
| Label 2 * | `l2` | 20 | Phone |
| Value 2 (number) * | `v2` | 8 | [number] |
| Label 3 | `l3` | 20 | Our live chat |
| Value 3 (number) | `v3` | 8 | [number] |
| Label 4 | `l4` | 20 | – |
| Value 4 (number) | `v4` | 8 | – |
| Which bar (1-4) * | `highlight` | 1 | 3 |
| Source * | `source` | 80 | Source: [who measured it, when] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-134",
  "values": {
    "title": "Average wait for a first reply",
    "unit": "hours",
    "l1": "Email",
    "v1": "[number]",
    "l2": "Phone",
    "v2": "[number]",
    "l3": "Our live chat",
    "v3": "[number]",
    "highlight": "3",
    "source": "Source: [who measured it, when]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-134', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-134.png' });
```
