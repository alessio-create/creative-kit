# Star review

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Client quote](CN-017-client-quote.md) · [Three facts →](CN-019-three-facts.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-018.png" alt="Star review, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-018-9x16.png" alt="Star review, 9:16" width="100%"></td>
</tr></table>

**CN-018** · Trust · single image · evidence A

A real review with stars, the reviewer and where it was left. Use it for consumer trust when you have public reviews.

> **Must be real:** real review, with consent

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Review statics are proven Meta proof and Facebook’s broad audience checks ratings; TikTok and Pinterest users do not browse for reviews.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats) · [2](https://runneth.com/library/formats/review)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Review * | `review` | 130 | [The review, word for word.] |
| Reviewer * | `reviewer` | 30 | Alex Morgan |
| Where it was left * | `where` | 24 | Online review |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-018",
  "values": {
    "review": "[The review, word for word.]",
    "reviewer": "Alex Morgan",
    "where": "Online review"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-018', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-018.png' });
```
