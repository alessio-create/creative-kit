# Launch teaser

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← A day behind the scenes](CN-178-a-day-behind-the-scenes.md) · [Take the quiz →](CN-180-take-the-quiz.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-179.png" alt="Launch teaser, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-179-9x16.png" alt="Launch teaser, 9:16" width="100%"></td>
</tr></table>

**CN-179** · Offer · single image · evidence C

A teaser with a headline, a launch date and a button. Use it before a real launch, with the reveal on that date.

> **Must be real:** a real launch date; the reveal post follows on that date

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Teasers suit Stories, seen in sequence and gone in a day, with a reminder or link sticker; Pins outlive the date.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `kicker` | 20 | Coming soon |
| Headline * | `headline` | 60 | Smaller. Quieter. Yours on [date]. |
| Date on the tag * | `date` | 14 | [date] |
| Button | `cta` | 24 | Get notified |
| Line beside the button | `line` | 60 | Comment NOTIFY and we’ll message you on the day. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-179",
  "values": {
    "kicker": "Coming soon",
    "headline": "Smaller. Quieter. Yours on [date].",
    "date": "[date]",
    "cta": "Get notified",
    "line": "Comment NOTIFY and we’ll message you on the day."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-179', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-179.png' });
```
