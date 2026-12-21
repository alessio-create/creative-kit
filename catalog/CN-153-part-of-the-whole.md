# Part of the whole

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Line chart](CN-152-line-chart.md) · [Decision tree →](CN-154-decision-tree.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-153.png" alt="Part of the whole, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-153-9x16.png" alt="Part of the whole, 9:16" width="100%"></td>
</tr></table>

**CN-153** · Teach · single image · evidence B

A donut of up to four shares with a centre figure and the source. Use it to show how a whole splits up.

> **Must be real:** shares from real data that add up to 100, and the source; up to 4 parts

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A sourced share chart is proof LinkedIn readers can judge; small labels fail in Stories and on TikTok.

Sources: [1](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Where a project’s hours go |
| Label 1 * | `l1` | 24 | Revisions |
| Share 1 in % * | `p1` | 3 | XX |
| Label 2 * | `l2` | 24 | Design |
| Share 2 in % * | `p2` | 3 | XX |
| Label 3 | `l3` | 24 | Build |
| Share 3 in % | `p3` | 3 | XX |
| Label 4 | `l4` | 24 | Calls |
| Share 4 in % | `p4` | 3 | XX |
| Centre figure | `big` | 6 | XX% |
| Centre label | `bigLabel` | 24 | on revisions |
| Source * | `source` | 80 | Source: [your time tracking, period] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-153",
  "values": {
    "title": "Where a project’s hours go",
    "l1": "Revisions",
    "p1": "XX",
    "l2": "Design",
    "p2": "XX",
    "l3": "Build",
    "p3": "XX",
    "l4": "Calls",
    "p4": "XX",
    "big": "XX%",
    "bigLabel": "on revisions",
    "source": "Source: [your time tracking, period]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-153', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-153.png' });
```
