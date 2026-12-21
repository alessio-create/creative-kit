# Handwritten note

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Question asked often](CN-021-question-asked-often.md) · [The source, word for word →](CN-023-the-source-word-for-word.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-022.png" alt="Handwritten note, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-022-9x16.png" alt="Handwritten note, 9:16" width="100%"></td>
</tr></table>

**CN-022** · Trust · single image · evidence B

A note in handwriting with a signature. Use it for a personal thank-you, a promise or a word from the founder.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A personal, lo-fi note feels native in the Instagram feed and Stories; on Pinterest a note with no reusable idea is rarely saved.

Sources: [1](https://runneth.com/library/formats/letter) · [2](https://runneth.com/library/formats/hand-drawn)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Note * | `note` | 120 | Thanks for trusting us with your project. We’ll write every Friday, even when there’s no news. |
| Signature * | `signature` | 30 | Laura |
| Line under it * | `line` | 50 | The little things get noticed. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-022",
  "values": {
    "note": "Thanks for trusting us with your project. We’ll write every Friday, even when there’s no news.",
    "signature": "Laura",
    "line": "The little things get noticed."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-022', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-022.png' });
```
