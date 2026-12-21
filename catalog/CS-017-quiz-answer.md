# Quiz answer

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Quiz question](CS-016-quiz-question.md) · [Product card →](CS-018-product-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-017.png" alt="Quiz answer, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-017-9x16.png" alt="Quiz answer, 9:16" width="100%"></td>
</tr></table>

**CS-017** · Teach · carousel slide · evidence B

The same options with the right one marked and why. Use it right after a quiz question slide.

> **Must be real:** same options as the question slide; the reason is true and short

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

The reveal rewards the swipe in Instagram carousels; alone in a Story or as a Pin, an answer with no question means little.

Sources: [1](https://runneth.com/library/formats/quiz)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Question, repeated small | `question` | 90 | What should go on the first line of a quote? |
| Option A * | `a` | 40 | Your logo |
| Option B * | `b` | 40 | The price |
| Option C | `c` | 40 | A thank-you |
| Option D | `d` | 40 | The terms |
| Right option (A-D) * | `right` | 1 | B |
| Why * | `why` | 140 | Clients look for the price first. Put it where they look, and the rest reads as the reason for it. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-017",
  "values": {
    "question": "What should go on the first line of a quote?",
    "a": "Your logo",
    "b": "The price",
    "c": "A thank-you",
    "d": "The terms",
    "right": "B",
    "why": "Clients look for the price first. Put it where they look, and the rest reads as the reason for it."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-017', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-017.png' });
```
