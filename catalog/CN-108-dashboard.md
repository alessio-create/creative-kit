# Dashboard

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Out of office](CN-107-out-of-office.md) · [Command bar →](CN-109-command-bar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-108.png" alt="Dashboard, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-108-9x16.png" alt="Dashboard, 9:16" width="100%"></td>
</tr></table>

**CN-108** · Product · single image · evidence B

A dashboard with three tiles. Use it to show what your software tracks, without figures.

> **Must be real:** the screen, without figures

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Dashboards speak to software buyers on LinkedIn; three tiles are small in Stories and dull on TikTok and Pinterest.

Sources: [1](https://runneth.com/library/formats/ui-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Everything on one screen |
| Tile 1 * | `m1` | 22 | Open quotes |
| Tile 2 * | `m2` | 22 | To be paid |
| Tile 3 | `m3` | 22 | Active clients |
| Line | `line` | 60 | Your numbers, updated by themselves. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-108",
  "values": {
    "title": "Everything on one screen",
    "m1": "Open quotes",
    "m2": "To be paid",
    "m3": "Active clients",
    "line": "Your numbers, updated by themselves."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-108', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-108.png' });
```
