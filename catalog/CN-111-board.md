# Board

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Switches](CN-110-switches.md) · [Video frame →](CN-112-video-frame.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-111.png" alt="Board, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-111-9x16.png" alt="Board, 9:16" width="100%"></td>
</tr></table>

**CN-111** · Product · single image · evidence C

A board with three columns and cards. Use it to show a workflow or the status of a project.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Boards are how teams work, so this lands on LinkedIn; columns of cards are small in Stories and dull on TikTok and Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Column 1 * | `c1` | 14 | To do |
| Column 2 * | `c2` | 14 | Doing |
| Column 3 * | `c3` | 14 | Done |
| Card 1 * | `k1` | 28 | New website quote |
| Card 2 * | `k2` | 28 | Homepage copy |
| Card 3 * | `k3` | 28 | Logo approved |
| Line under * | `line` | 60 | Every job has a place. And it shows. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-111",
  "values": {
    "c1": "To do",
    "c2": "Doing",
    "c3": "Done",
    "k1": "New website quote",
    "k2": "Homepage copy",
    "k3": "Logo approved",
    "line": "Every job has a place. And it shows."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-111', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-111.png' });
```
