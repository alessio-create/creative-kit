# Advent calendar

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Alarm screen](CN-147-alarm-screen.md) · [Scratch card →](CN-149-scratch-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-148.png" alt="Advent calendar, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-148-9x16.png" alt="Advent calendar, 9:16" width="100%"></td>
</tr></table>

**CN-148** · Offer · single image · evidence C

A grid of numbered doors, one open with today’s offer. Use it for a real run of daily offers in a season.

> **Must be real:** real daily offers, dates and terms

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Daily offers suit Stories, which people check every day, and Facebook’s deal seekers; LinkedIn is not a coupon feed, and Pins outlive the season.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Twelve days, twelve gifts |
| Doors (12 or 24) * | `days` | 2 | 12 |
| Open door number * | `open` | 2 | 5 |
| Today’s offer * | `offer` | 30 | Free gift wrap |
| Terms * | `terms` | 70 | One offer a day, until [date]. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-148",
  "values": {
    "title": "Twelve days, twelve gifts",
    "days": "12",
    "open": "5",
    "offer": "Free gift wrap",
    "terms": "One offer a day, until [date]."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-148', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-148.png' });
```
