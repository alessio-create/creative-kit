# Sticky note

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Poll: A or B](CN-026-poll-a-or-b.md) · [One giant word →](CN-028-one-giant-word.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-027.png" alt="Sticky note, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-027-9x16.png" alt="Sticky note, 9:16" width="100%"></td>
</tr></table>

**CN-027** · Attention · single image · evidence B

A sticky note with a short message. Use it for a reminder, a tip or an aside that should feel handwritten.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A sticky note feels casual and native in feed and Stories; there is too little on it for Pinterest users to save.

Sources: [1](https://runneth.com/library/formats/post-it)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Note * | `note` | 60 | Send the quote by Friday! |
| Line * | `line` | 60 | If sticky notes are your system, let’s talk. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-027",
  "values": {
    "note": "Send the quote by Friday!",
    "line": "If sticky notes are your system, let’s talk."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-027', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-027.png' });
```
