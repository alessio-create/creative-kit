# Three facts

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Star review](CN-018-star-review.md) · [Portrait card →](CN-020-portrait-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-019.png" alt="Three facts, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-019-9x16.png" alt="Three facts, 9:16" width="100%"></td>
</tr></table>

**CN-019** · Trust · single image · evidence B

Three big figures, each with a few words. Use it to sum up your track record or a topic in numbers.

> **Must be real:** true facts only

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Labelled figures suit LinkedIn’s proof-minded readers; three numbers and labels shrink too far in a Story and feel corporate on TikTok.

Sources: [1](https://runneth.com/library/formats/statistic) · [2](https://runneth.com/library/formats/infographic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Who looks after you |
| First fact, big * | `oneBig` | 6 | [year] |
| First fact, words * | `one` | 40 | the year the studio was founded |
| Second fact, big * | `twoBig` | 6 | [n] |
| Second fact, words * | `two` | 40 | websites delivered to small firms |
| Third fact, big * | `threeBig` | 6 | 1 |
| Third fact, words * | `three` | 40 | one point of contact, start to finish |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-019",
  "values": {
    "title": "Who looks after you",
    "oneBig": "[year]",
    "one": "the year the studio was founded",
    "twoBig": "[n]",
    "two": "websites delivered to small firms",
    "threeBig": "1",
    "three": "one point of contact, start to finish"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-019', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-019.png' });
```
