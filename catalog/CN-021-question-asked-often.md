# Question asked often

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Portrait card](CN-020-portrait-card.md) · [Handwritten note →](CN-022-handwritten-note.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-021.png" alt="Question asked often, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-021-9x16.png" alt="Question asked often, 9:16" width="100%"></td>
</tr></table>

**CN-021** · Trust · single image · evidence B

One question clients often ask and your short answer. Use it to settle a common doubt before the sale.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Q&A content suits high-consideration and B2B buying, so LinkedIn leads; on TikTok a brand FAQ feels like customer service, not content.

Sources: [1](https://runneth.com/library/formats/faq) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Small label * | `label` | 24 | FREQUENT QUESTION |
| Question * | `question` | 70 | Can I edit the site myself after launch? |
| Answer * | `answer` | 180 | Yes. You get a simple dashboard and an hour of training. For bigger changes, write to us and get a quote before any work starts. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-021",
  "values": {
    "label": "FREQUENT QUESTION",
    "question": "Can I edit the site myself after launch?",
    "answer": "Yes. You get a simple dashboard and an hour of training. For bigger changes, write to us and get a quote before any work starts."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-021', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-021.png' });
```
