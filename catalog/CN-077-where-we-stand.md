# Where we stand

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← From here to there](CN-076-from-here-to-there.md) · [Countdown →](CN-078-countdown.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-077.png" alt="Where we stand, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-077-9x16.png" alt="Where we stand, 9:16" width="100%"></td>
</tr></table>

**CN-077** · Contrast · single image · evidence C

A scale between two ends with your mark on it. Use it to place yourself or an idea on a spectrum.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Positioning on a spectrum is a LinkedIn opinion device; it gives Pinterest searchers nothing to act on.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| One end * | `left` | 22 | Off the shelf |
| Other end * | `right` | 22 | Custom-built |
| The mark * | `mark` | 26 | We are here |
| Position, 0 to 100 * | `where` | 3 | 72 |
| Under it | `line` | 80 | Start from a ready base. We adapt it to how you work. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-077",
  "values": {
    "left": "Off the shelf",
    "right": "Custom-built",
    "mark": "We are here",
    "where": "72",
    "line": "Start from a ready base. We adapt it to how you work."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-077', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-077.png' });
```
