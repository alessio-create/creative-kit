# FAQ slide

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Product card](CS-018-product-card.md) · [Pros and cons →](CS-020-pros-and-cons.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-019.png" alt="FAQ slide, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-019-9x16.png" alt="FAQ slide, 9:16" width="100%"></td>
</tr></table>

**CS-019** · Trust · carousel slide · evidence B

One question and its answer, with a row showing which question this is. Use it for an FAQ carousel.

> **Must be real:** questions clients really ask; `point` lights the question in the row

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

FAQ carousels answer B2B and high-consideration questions on LinkedIn; out of the sequence the slide lacks context for Stories or Pins.

Sources: [1](https://runneth.com/library/formats/faq) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Number of questions * | `total` | 1 | 5 |
| Question * | `question` | 90 | Can I change the scope after I sign? |
| Answer * | `answer` | 220 | Yes. Small changes are free in the first week. Bigger ones get a new line on the quote, priced before we start, so nothing appears on the invoice you didn’t see. |
| Line under | `more` | 50 | Something else? Ask in the comments |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-019",
  "values": {
    "total": "5",
    "question": "Can I change the scope after I sign?",
    "answer": "Yes. Small changes are free in the first week. Bigger ones get a new line on the quote, priced before we start, so nothing appears on the invoice you didn’t see.",
    "more": "Something else? Ask in the comments"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-019', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-019.png' });
```
