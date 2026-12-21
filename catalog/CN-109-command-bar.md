# Command bar

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Dashboard](CN-108-dashboard.md) · [Switches →](CN-110-switches.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-109.png" alt="Command bar, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-109-9x16.png" alt="Command bar, 9:16" width="100%"></td>
</tr></table>

**CN-109** · Product · single image · evidence C

A command bar with three actions. Use it to show your product does things fast from one input.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Command bars are familiar to the tech audience on LinkedIn; Facebook, TikTok and Pinterest users rarely recognise one.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| In the bar * | `query` | 30 | What do you want to do? |
| Action 1 * | `a1` | 30 | New quote |
| Action 2 * | `a2` | 30 | Chase a payment |
| Action 3 | `a3` | 30 | Open a client record |
| Line under * | `line` | 60 | Everything two keystrokes away. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-109",
  "values": {
    "query": "What do you want to do?",
    "a1": "New quote",
    "a2": "Chase a payment",
    "a3": "Open a client record",
    "line": "Everything two keystrokes away."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-109', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-109.png' });
```
