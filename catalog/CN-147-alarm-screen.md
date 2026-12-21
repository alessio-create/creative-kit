# Alarm screen

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Bingo card](CN-146-bingo-card.md) · [Advent calendar →](CN-148-advent-calendar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-147.png" alt="Alarm screen, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-147-9x16.png" alt="Alarm screen, 9:16" width="100%"></td>
</tr></table>

**CN-147** · Attention · single image · evidence C

A phone alarm screen with labelled alarms and a headline. Use it for routines, reminders and deadlines.

> **Must be real:** neutral design, no phone-system copy

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

An alarm screen is native to the full phone view of Stories; LinkedIn and Pinterest users are not in a phone moment.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Time * | `time` | 5 | 06:30 |
| Alarm label * | `label` | 36 | Send the quote you promised Friday |
| Second alarm time | `a2` | 5 | 07:00 |
| Second alarm label | `l2` | 30 | Reply to yesterday’s enquiry |
| Third alarm time | `a3` | 5 | 07:15 |
| Third alarm label | `l3` | 30 | Chase the unpaid invoice |
| Stop button | `stop` | 12 | Done |
| Headline * | `headline` | 60 | Or let the reminders send themselves. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-147",
  "values": {
    "time": "06:30",
    "label": "Send the quote you promised Friday",
    "a2": "07:00",
    "l2": "Reply to yesterday’s enquiry",
    "a3": "07:15",
    "l3": "Chase the unpaid invoice",
    "stop": "Done",
    "headline": "Or let the reminders send themselves."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-147', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-147.png' });
```
