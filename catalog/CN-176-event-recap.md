# Event recap

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Milestone](CN-175-milestone.md) · [Gift guide →](CN-177-gift-guide.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-176.png" alt="Event recap, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-176-9x16.png" alt="Event recap, 9:16" width="100%"></td>
</tr></table>

**CN-176** · Trust · single image · evidence C

Three event photos, three counts and what comes next. Use it after a workshop, meetup or conference you ran.

> **Must be real:** your own photos, with consent of the people shown; counts from the sign-in list

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Event recaps suit Facebook, where communities gather, and LinkedIn, where attendees tag each other; three photos and counts are small in a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Small line | `kicker` | 30 | Recap · [event name] |
| Title * | `title` | 60 | Thank you for coming. Here’s the day in numbers. |
| Event photo 1 | `img1` | picture | – |
| Event photo 2 | `img2` | picture | – |
| Event photo 3 | `img3` | picture | – |
| Number 1 * | `n1` | 6 | [n] |
| Label 1 * | `l1` | 24 | people in the room |
| Number 2 | `n2` | 6 | [n] |
| Label 2 | `l2` | 24 | talks |
| Number 3 | `n3` | 6 | [n] |
| Label 3 | `l3` | 24 | questions asked |
| Next line | `next` | 50 | Next one: [date]. Join the list. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-176",
  "values": {
    "kicker": "Recap · [event name]",
    "title": "Thank you for coming. Here’s the day in numbers.",
    "n1": "[n]",
    "l1": "people in the room",
    "n2": "[n]",
    "l2": "talks",
    "n3": "[n]",
    "l3": "questions asked",
    "next": "Next one: [date]. Join the list."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-176', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-176.png' });
```
