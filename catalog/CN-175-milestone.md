# Milestone

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← We’re hiring](CN-174-we-re-hiring.md) · [Event recap →](CN-176-event-recap.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-175.png" alt="Milestone, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-175-9x16.png" alt="Milestone, 9:16" width="100%"></td>
</tr></table>

**CN-175** · Trust · single image · evidence C

A real, dated number, what it counts, since when, and a thank-you. Use it to mark a milestone and thank the people behind it.

> **Must be real:** the number is real and dated; thank the people, not yourself

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Milestones are company news LinkedIn’s audience reacts to; on TikTok and Pinterest a brand’s number has no reason to be shared or saved.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Number * | `number` | 6 | [n] |
| What it counts * | `unit` | 20 | years |
| Since | `since` | 20 | Since [year] |
| Headline * | `headline` | 60 | Thank you for every quote you signed with us. |
| Thank-you line | `thanks` | 90 | To [n] clients, and a team of [n] who answer every message. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-175",
  "values": {
    "number": "[n]",
    "unit": "years",
    "since": "Since [year]",
    "headline": "Thank you for every quote you signed with us.",
    "thanks": "To [n] clients, and a team of [n] who answer every message."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-175', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-175.png' });
```
