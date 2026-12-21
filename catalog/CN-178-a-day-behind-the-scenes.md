# A day behind the scenes

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Gift guide](CN-177-gift-guide.md) · [Launch teaser →](CN-179-launch-teaser.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-178.png" alt="A day behind the scenes, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-178-9x16.png" alt="A day behind the scenes, 9:16" width="100%"></td>
</tr></table>

**CN-178** · Trust · single image · evidence B

A real day in five time slots with one hour marked and a photo. Use it to show the work clients never see.

> **Must be real:** a real day, real times; the marked hour is the work clients never see

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Behind-the-scenes builds trust on Instagram and LinkedIn, where people follow people; Pinterest users do not save someone else’s day.

Sources: [1](https://runneth.com/library/formats/behind-the-scenes)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | A day at the studio, honestly |
| Time 1 * | `t1` | 5 | 08:30 |
| What 1 * | `a1` | 44 | Inbox and the first coffee |
| Time 2 * | `t2` | 5 | 10:00 |
| What 2 * | `a2` | 44 | Call with a new client |
| Time 3 * | `t3` | 5 | 12:30 |
| What 3 * | `a3` | 44 | Three sketches. Two go in the bin. |
| Time 4 | `t4` | 5 | 15:00 |
| What 4 | `a4` | 44 | Rewriting the quote, line by line |
| Time 5 | `t5` | 5 | 17:30 |
| What 5 | `a5` | 44 | Sent. Then the follow-up note. |
| Hour to mark (1 = first) | `mark` | 1 | 4 |
| Mark label | `note` | 30 | The part nobody sees |
| Photo from the day | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-178",
  "values": {
    "title": "A day at the studio, honestly",
    "t1": "08:30",
    "a1": "Inbox and the first coffee",
    "t2": "10:00",
    "a2": "Call with a new client",
    "t3": "12:30",
    "a3": "Three sketches. Two go in the bin.",
    "t4": "15:00",
    "a4": "Rewriting the quote, line by line",
    "t5": "17:30",
    "a5": "Sent. Then the follow-up note.",
    "mark": "4",
    "note": "The part nobody sees"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-178', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-178.png' });
```
