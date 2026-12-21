# Calendar invite

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Error dialog](CN-051-error-dialog.md) · [Arrow to the small print →](CN-053-arrow-to-the-small-print.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-052.png" alt="Calendar invite, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-052-9x16.png" alt="Calendar invite, 9:16" width="100%"></td>
</tr></table>

**CN-052** · Attention · single image · evidence B

A calendar invite with the event, the time and a note. Use it to promote an event, a deadline or a meeting slot.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A dated invite fits Stories urgency and LinkedIn’s work calendars; it goes stale on Pinterest and reads as admin on TikTok.

Sources: [1](https://runneth.com/library/formats/calendar-app-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Event * | `title` | 44 | A call you could have skipped |
| When * | `when` | 28 | Today, 6:30 PM |
| Note * | `note` | 80 | One page of answers would have done it. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-052",
  "values": {
    "title": "A call you could have skipped",
    "when": "Today, 6:30 PM",
    "note": "One page of answers would have done it."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-052', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-052.png' });
```
