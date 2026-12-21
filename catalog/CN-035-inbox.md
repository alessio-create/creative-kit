# Inbox

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Phone with the app](CN-034-phone-with-the-app.md) · [Voucher →](CN-036-voucher.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-035.png" alt="Inbox, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-035-9x16.png" alt="Inbox, 9:16" width="100%"></td>
</tr></table>

**CN-035** · Product · single image · evidence B

An email inbox with one message highlighted. Use it to show what your newsletter or service sends, or the email nobody wants.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Email is daily work life, so it lands on LinkedIn; TikTok and Pinterest audiences do not browse to look at inboxes.

Sources: [1](https://runneth.com/library/formats/email-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| First email * | `one` | 44 | October invoice |
| Highlighted email * | `two` | 44 | Your project: today’s update |
| Third email * | `three` | 44 | Reminder: approve the drafts by Thursday |
| Headline * | `headline` | 60 | One email every Friday. No more “where are we at?” |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-035",
  "values": {
    "one": "October invoice",
    "two": "Your project: today’s update",
    "three": "Reminder: approve the drafts by Thursday",
    "headline": "One email every Friday. No more “where are we at?”"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-035', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-035.png' });
```
