# The source, word for word

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Handwritten note](CN-022-handwritten-note.md) · [Warning tape →](CN-024-warning-tape.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-023.png" alt="The source, word for word, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-023-9x16.png" alt="The source, word for word, 9:16" width="100%"></td>
</tr></table>

**CN-023** · Trust · single image · evidence C

An exact quote from a law, report or study, with the source. Use it when the original words are stronger than any summary.

> **Must be real:** exact words, source required

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Primary sources build authority with LinkedIn’s professional audience; a verbatim quote is too long for a Story and too dry for TikTok.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| The exact words * | `quote` | 200 | [Paste the exact sentence from the source here, word for word.] |
| Source * | `source` | 60 | Source: document, section |
| Line * | `line` | 40 | Quote it. Don’t paraphrase. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-023",
  "values": {
    "quote": "[Paste the exact sentence from the source here, word for word.]",
    "source": "Source: document, section",
    "line": "Quote it. Don’t paraphrase."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-023', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-023.png' });
```
