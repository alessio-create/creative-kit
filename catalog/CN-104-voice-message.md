# Voice message

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Command line](CN-103-command-line.md) · [Front page →](CN-105-front-page.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-104.png" alt="Voice message, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-104-9x16.png" alt="Voice message, 9:16" width="100%"></td>
</tr></table>

**CN-104** · Attention · single image · evidence C

A voice-note bubble with a length and lines. Use it to make a message feel personal, like a voice memo.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A voice note feels personal on a full phone screen; Pinterest users have no use for one.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Length * | `length` | 6 | 3:42 |
| Line * | `line` | 80 | A three-minute voice note to ask how much it costs. |
| Line under | `punch` | 60 | Put it on the first screen. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-104",
  "values": {
    "length": "3:42",
    "line": "A three-minute voice note to ask how much it costs.",
    "punch": "Put it on the first screen."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-104', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-104.png' });
```
