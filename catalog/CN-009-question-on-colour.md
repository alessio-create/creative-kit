# Question on colour

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Stamp on the document](CN-008-stamp-on-the-document.md) · [Checklist →](CN-010-checklist.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-009.png" alt="Question on colour, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-009-9x16.png" alt="Question on colour, 9:16" width="100%"></td>
</tr></table>

**CN-009** · Attention · single image · evidence A

A single question set big on a flat colour, with a line under it. Use it as a hook that makes people answer in their head or in the comments.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Text-only statics top Motion’s 2026 Meta hit rates, and a question pairs with the Stories question sticker; Pinterest searchers want answers, not questions.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Question * | `question` | 60 | Your site gets visits but zero enquiries? |
| Line under it * | `answer` | 70 | A 20-minute call shows where they drop off. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-009",
  "values": {
    "question": "Your site gets visits but zero enquiries?",
    "answer": "A 20-minute call shows where they drop off."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-009', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-009.png' });
```
