# Ticket

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Free guide](CN-085-free-guide.md) · [Bring a colleague →](CN-087-bring-a-colleague.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-086.png" alt="Ticket, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-086-9x16.png" alt="Ticket, 9:16" width="100%"></td>
</tr></table>

**CN-086** · Offer · single image · evidence B

An event ticket with the kind of event, title, date, time and call to action. Use it to promote a workshop, webinar or live event.

> **Must be real:** the real date and time

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Events with a date suit Stories urgency, Facebook events and LinkedIn professional sessions; the date goes stale on Pinterest.

Sources: [1](https://runneth.com/library/formats/event-announcement)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Kind of event * | `kind` | 26 | Online workshop |
| Title * | `title` | 50 | Quotes that get signed |
| Date * | `date` | 12 | [date] |
| Time | `time` | 10 | [time] |
| Call to action | `cta` | 34 | Sign up via the link |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-086",
  "values": {
    "kind": "Online workshop",
    "title": "Quotes that get signed",
    "date": "[date]",
    "time": "[time]",
    "cta": "Sign up via the link"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-086', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-086.png' });
```
