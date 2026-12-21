# Command line

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Reply time](CN-102-reply-time.md) · [Voice message →](CN-104-voice-message.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-103.png" alt="Command line, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-103-9x16.png" alt="Command line, 9:16" width="100%"></td>
</tr></table>

**CN-103** · Attention · single image · evidence C

A terminal with a command and its answers. Use it for a tech audience or to show automation.

> **Must be real:** looks like a terminal

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Developers and tech buyers on LinkedIn read a terminal instantly; Facebook’s broad audience and Pinterest’s browsers do not.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Command * | `cmd` | 44 | open quote_v7_FINAL.pdf |
| Answer 1 * | `o1` | 44 | Error: six other versions exist. |
| Answer 2 | `o2` | 44 | Which one did the client sign? |
| Line under * | `punch` | 60 | One version, always online. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-103",
  "values": {
    "cmd": "open quote_v7_FINAL.pdf",
    "o1": "Error: six other versions exist.",
    "o2": "Which one did the client sign?",
    "punch": "One version, always online."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-103', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-103.png' });
```
