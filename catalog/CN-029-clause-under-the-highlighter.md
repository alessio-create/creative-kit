# Clause under the highlighter

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← One giant word](CN-028-one-giant-word.md) · [Comment the word →](CN-030-comment-the-word.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-029.png" alt="Clause under the highlighter, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-029-9x16.png" alt="Clause under the highlighter, 9:16" width="100%"></td>
</tr></table>

**CN-029** · Attention · single image · evidence B

A contract or document clause with part of it highlighted. Use it to point at the line that matters in a law, contract or policy.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Reading a real clause fits LinkedIn’s professional audience; the small document text fails in Stories, on TikTok and on Pinterest.

Sources: [1](https://runneth.com/library/formats/document-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Clause heading * | `heading` | 30 | SECTION 7 · CANCELLATION |
| Text before * | `before` | 110 | The client may cancel the subscription by giving written notice. |
| Highlighted text * | `marked` | 90 | Notice must be given 90 days before the yearly renewal. |
| Line * | `line` | 40 | These are the lines that matter. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-029",
  "values": {
    "heading": "SECTION 7 · CANCELLATION",
    "before": "The client may cancel the subscription by giving written notice.",
    "marked": "Notice must be given 90 days before the yearly renewal.",
    "line": "These are the lines that matter."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-029', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-029.png' });
```
