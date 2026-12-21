# Stamp on the document

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Crossed-out list](CN-007-crossed-out-list.md) · [Question on colour →](CN-009-question-on-colour.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-008.png" alt="Stamp on the document, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-008-9x16.png" alt="Stamp on the document, 9:16" width="100%"></td>
</tr></table>

**CN-008** · Attention · single image · evidence B

A document page with a big stamp across it, such as APPROVED. Use it to announce a decision, a rule or a verdict.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Documents and verdicts suit LinkedIn’s work context; on TikTok and Pinterest a mock document lacks the native or inspiring feel those feeds reward.

Sources: [1](https://runneth.com/library/formats/document-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Document heading * | `heading` | 30 | INVOICE NO. 112 |
| Document text * | `body` | 160 | Design and build of the new company website, as per the accepted quote. Payment by bank transfer, due 30 days from the invoice date. |
| Stamp * | `stamp` | 10 | OVERDUE |
| Line * | `line` | 40 | Waiting doesn’t get you paid. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-008",
  "values": {
    "heading": "INVOICE NO. 112",
    "body": "Design and build of the new company website, as per the accepted quote. Payment by bank transfer, due 30 days from the invoice date.",
    "stamp": "OVERDUE",
    "line": "Waiting doesn’t get you paid."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-008', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-008.png' });
```
