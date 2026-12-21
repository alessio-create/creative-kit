# Line chart

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Cycle](CN-151-cycle.md) · [Part of the whole →](CN-153-part-of-the-whole.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-152.png" alt="Line chart, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-152-9x16.png" alt="Line chart, 9:16" width="100%"></td>
</tr></table>

**CN-152** · Teach · single image · evidence B

A line of real values over time with one point annotated, and the source. Use it when the story is a trend.

> **Must be real:** real data, unit, period and source; with placeholders it draws a sample shape

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A sourced trend gives LinkedIn readers proof to judge; axis labels shrink in Stories and read as a lecture on TikTok.

Sources: [1](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) · [2](https://runneth.com/library/formats/statistic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Average reply time to new enquiries |
| Unit | `unit` | 20 | hours |
| X labels, split by ; * | `labels` | 80 | Jan;Feb;Mar;Apr;May;Jun |
| Values, split by ; * | `values` | 80 | [number];[number];[number];[number];[number];[number] |
| Point to annotate (1 = first) | `mark` | 2 | 4 |
| Note on that point | `note` | 50 | We added the reply template here |
| Source * | `source` | 80 | Source: [who measured it, when] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-152",
  "values": {
    "title": "Average reply time to new enquiries",
    "unit": "hours",
    "labels": "Jan;Feb;Mar;Apr;May;Jun",
    "values": "[number];[number];[number];[number];[number];[number]",
    "mark": "4",
    "note": "We added the reply template here",
    "source": "Source: [who measured it, when]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-152', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-152.png' });
```
