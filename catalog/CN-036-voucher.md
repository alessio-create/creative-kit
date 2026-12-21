# Voucher

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Inbox](CN-035-inbox.md) · [Timeline →](CN-037-timeline.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-036.png" alt="Voucher, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-036-9x16.png" alt="Voucher, 9:16" width="100%"></td>
</tr></table>

**CN-036** · Product · single image · evidence C

A coupon with the offer, a detail, a code and an end date. Use it for a real discount with a code.

> **Must be real:** real offer and date

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Codes and short validity fit Stories and Facebook’s deal-minded audience; LinkedIn is not a coupon feed, and Pins outlive the end date.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Offer * | `offer` | 40 | Free first call |
| Detail * | `detail` | 70 | Thirty minutes to find where your site loses clients. |
| Code or word * | `code` | 12 | FIRST |
| Valid until * | `until` | 30 | Valid until [date] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-036",
  "values": {
    "offer": "Free first call",
    "detail": "Thirty minutes to find where your site loses clients.",
    "code": "FIRST",
    "until": "Valid until [date]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-036', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-036.png' });
```
