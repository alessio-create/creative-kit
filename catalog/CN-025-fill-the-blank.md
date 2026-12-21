# Fill the blank

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Warning tape](CN-024-warning-tape.md) · [Poll: A or B →](CN-026-poll-a-or-b.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-025.png" alt="Fill the blank, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-025-9x16.png" alt="Fill the blank, 9:16" width="100%"></td>
</tr></table>

**CN-025** · Attention · single image · evidence C

A sentence with a blank and the answer. Use it to invite replies or to deliver a punchline.

> **Must be real:** ___ is the blank

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A blank asks for a reply, which pairs with the Stories question sticker and Instagram comments; it gives Pinterest searchers nothing to save.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Sentence with ___ * | `sentence` | 70 | A quote without ___ is just a promise. |
| The answer * | `answer` | 70 | The answer: a delivery date. Always add one. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-025",
  "values": {
    "sentence": "A quote without ___ is just a promise.",
    "answer": "The answer: a delivery date. Always add one."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-025', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-025.png' });
```
