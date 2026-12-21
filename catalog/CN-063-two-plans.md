# Two plans

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← One feature, shown](CN-062-one-feature-shown.md) · [How it works, in a line →](CN-064-how-it-works-in-a-line.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-063.png" alt="Two plans, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-063-9x16.png" alt="Two plans, 9:16" width="100%"></td>
</tr></table>

**CN-063** · Product · single image · evidence B

Two plans side by side, each with price and who it is for. Use it when choosing between two options is the main question.

> **Must be real:** your real prices

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A small comparison makes a price choice easy for Meta shoppers; two columns of prices are cramped in Stories and off key on TikTok and Pinterest.

Sources: [1](https://www.nngroup.com/articles/comparison-tables/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Two ways to start |
| Plan 1 * | `a` | 18 | Basic |
| Price 1 * | `ap` | 12 | € — |
| For whom 1 | `al` | 50 | For getting started. |
| Plan 2 * | `b` | 18 | Complete |
| Price 2 * | `bp` | 12 | € — |
| For whom 2 | `bl` | 50 | For full, hands-on support. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-063",
  "values": {
    "title": "Two ways to start",
    "a": "Basic",
    "ap": "€ —",
    "al": "For getting started.",
    "b": "Complete",
    "bp": "€ —",
    "bl": "For full, hands-on support."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-063', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-063.png' });
```
