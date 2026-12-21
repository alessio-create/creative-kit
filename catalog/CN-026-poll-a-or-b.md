# Poll: A or B

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Fill the blank](CN-025-fill-the-blank.md) · [Sticky note →](CN-027-sticky-note.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-026.png" alt="Poll: A or B, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-026-9x16.png" alt="Poll: A or B, 9:16" width="100%"></td>
</tr></table>

**CN-026** · Attention · single image · evidence C

A question with two answers side by side. Use it to start a conversation or learn what your audience prefers.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Stories have a native poll sticker that turns this into real votes; Facebook demotes posts that ask for votes as engagement bait, and Pinterest has no polls.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Question * | `question` | 60 | A client asks for “a quick change”. What do you do? |
| Answer A * | `a` | 30 | Just do it |
| Answer B * | `b` | 30 | Send a quote |
| Line * | `line` | 40 | Answer in the comments. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-026",
  "values": {
    "question": "A client asks for “a quick change”. What do you do?",
    "a": "Just do it",
    "b": "Send a quote",
    "line": "Answer in the comments."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-026', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-026.png' });
```
