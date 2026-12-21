# Pick a time

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Audit score](CN-166-audit-score.md) · [Partnership announcement →](CN-168-partnership-announcement.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-167.png" alt="Pick a time, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-167-9x16.png" alt="Pick a time, 9:16" width="100%"></td>
</tr></table>

**CN-167** · Offer · single image · evidence C

A booking calendar with days, open slots and one selected. Use it to make booking a call or a demo concrete.

> **Must be real:** slots from your real availability; never invent taken slots

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Booking a slot fits the link sticker in Stories and the demo habit of LinkedIn buyers; TikTok and Pinterest users are not booking calls.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | See it on your own quotes |
| Line under | `sub` | 60 | A [n]-minute demo with a person, not a deck |
| Days, split by ; * | `days` | 40 | Mon;Tue;Wed;Thu;Fri |
| Active day (1 = first) | `day` | 1 | 2 |
| Times, split by ; * | `slots` | 80 | 09:30;10:00;11:30;14:00;15:30;16:00;17:00;17:30 |
| Selected time | `selected` | 5 | 11:30 |
| Taken times, split by ; | `taken` | 40 | 10:00;15:30 |
| Detail line | `duration` | 50 | [n] min · video call · no slides |
| Button | `cta` | 24 | Book this slot |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-167",
  "values": {
    "title": "See it on your own quotes",
    "sub": "A [n]-minute demo with a person, not a deck",
    "days": "Mon;Tue;Wed;Thu;Fri",
    "day": "2",
    "slots": "09:30;10:00;11:30;14:00;15:30;16:00;17:00;17:30",
    "selected": "11:30",
    "taken": "10:00;15:30",
    "duration": "[n] min · video call · no slides",
    "cta": "Book this slot"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-167', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-167.png' });
```
