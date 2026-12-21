# What is inside

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Free trial](CN-082-free-trial.md) · [Waiting list →](CN-084-waiting-list.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-083.png" alt="What is inside, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-083-9x16.png" alt="What is inside, 9:16" width="100%"></td>
</tr></table>

**CN-083** · Offer · single image · evidence C

A title, four included items and a last line. Use it to show the contents of a course, box or package.

> **Must be real:** only what is really included

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Showing exactly what you get answers the buyer’s main question in Meta ads; it is solid but not special on the other feeds.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 28 | What’s inside |
| Item 1 * | `i1` | 40 | Recorded lessons |
| Item 2 * | `i2` | 40 | Templates to copy |
| Item 3 | `i3` | 40 | One group call a month |
| Item 4 | `i4` | 40 | Answers to your questions |
| Last line | `foot` | 50 | All included in the price. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-083",
  "values": {
    "title": "What’s inside",
    "i1": "Recorded lessons",
    "i2": "Templates to copy",
    "i3": "One group call a month",
    "i4": "Answers to your questions",
    "foot": "All included in the price."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-083', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-083.png' });
```
