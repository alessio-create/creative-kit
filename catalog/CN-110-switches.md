# Switches

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Command bar](CN-109-command-bar.md) · [Board →](CN-111-board.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-110.png" alt="Switches, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-110-9x16.png" alt="Switches, 9:16" width="100%"></td>
</tr></table>

**CN-110** · Product · single image · evidence C

Three on and off switches. Use it to show settings, choices or habits turned on and off.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Toggles read at a glance like a phone setting, in feed and in Stories; they give Pinterest users nothing to save.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Switch on what you need |
| Switch 1 * | `s1` | 30 | Client reminders |
| Switch 2 * | `s2` | 30 | Invoice on signature |
| Switch 3 | `s3` | 30 | Monday report |
| Line | `line` | 50 | Everything else stays off. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-110",
  "values": {
    "title": "Switch on what you need",
    "s1": "Client reminders",
    "s2": "Invoice on signature",
    "s3": "Monday report",
    "line": "Everything else stays off."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-110', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-110.png' });
```
