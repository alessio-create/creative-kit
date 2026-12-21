# Deadline on the calendar

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Myth and fact](CN-013-myth-and-fact.md) · [Search bar →](CN-015-search-bar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-014.png" alt="Deadline on the calendar, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-014-9x16.png" alt="Deadline on the calendar, 9:16" width="100%"></td>
</tr></table>

**CN-014** · Attention · single image · evidence B

A big number of days left, with a unit and a sourced line. Use it for a real legal or market deadline your audience must meet.

> **Must be real:** source required

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Urgency fits Stories, which vanish in a day, and LinkedIn for compliance dates; Pins live for months, so a deadline goes stale.

Sources: [1](https://runneth.com/library/formats/countdown)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Number * | `number` | 3 | XX |
| Unit * | `unit` | 10 | DAYS |
| Line * | `line` | 50 | to send the invoice after the job is done. |
| Source * | `source` | 80 | Source: regulation, article |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-014",
  "values": {
    "number": "XX",
    "unit": "DAYS",
    "line": "to send the invoice after the job is done.",
    "source": "Source: regulation, article"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-014', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-014.png' });
```
