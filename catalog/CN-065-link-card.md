# Link card

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← How it works, in a line](CN-064-how-it-works-in-a-line.md) · [Invitation to a call →](CN-066-invitation-to-a-call.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-065.png" alt="Link card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-065-9x16.png" alt="Link card, 9:16" width="100%"></td>
</tr></table>

**CN-065** · Product · single image · evidence C

An invitation, a web address and a line under it. Use it to send people to one page.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Stories carry a link sticker and Facebook and LinkedIn posts take links; Instagram feed captions cannot hold a clickable link.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Invitation * | `line` | 34 | Try it now |
| Address * | `url` | 34 | yoursite.com/try |
| Under it | `hint` | 50 | Two minutes, from your phone. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-065",
  "values": {
    "line": "Try it now",
    "url": "yoursite.com/try",
    "hint": "Two minutes, from your phone."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-065', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-065.png' });
```
