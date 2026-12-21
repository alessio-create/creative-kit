# Warning tape

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← The source, word for word](CN-023-the-source-word-for-word.md) · [Fill the blank →](CN-025-fill-the-blank.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-024.png" alt="Warning tape, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-024-9x16.png" alt="Warning tape, 9:16" width="100%"></td>
</tr></table>

**CN-024** · Attention · single image · evidence B

Hazard tape across the frame with a word, a headline and a line. Use it to flag a risk, a mistake or a change people must notice.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A loud pattern stops the scroll in feed and Stories; Pinterest users browse calmly for ideas, so alarm graphics fall flat.

Sources: [1](https://runneth.com/library/formats/warning-screen)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Tape word * | `tape` | 14 | WARNING |
| Headline * | `headline` | 60 | Is your biggest client half your revenue? |
| Line * | `line` | 70 | If they leave, half your business leaves too. Plan for it today. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-024",
  "values": {
    "tape": "WARNING",
    "headline": "Is your biggest client half your revenue?",
    "line": "If they leave, half your business leaves too. Plan for it today."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-024', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-024.png' });
```
