# Where we meet

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Meme](CN-074-meme.md) · [From here to there →](CN-076-from-here-to-there.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-075.png" alt="Where we meet, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-075-9x16.png" alt="Where we meet, 9:16" width="100%"></td>
</tr></table>

**CN-075** · Contrast · single image · evidence C

Two circles and what sits where they overlap. Use it to show where two skills, markets or ideas meet.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A Venn diagram is a familiar framework on LinkedIn; on TikTok a static diagram feels like a lecture.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Left circle * | `a` | 30 | What you need |
| Right circle * | `b` | 30 | What we do best |
| In the middle * | `mid` | 14 | Us |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-075",
  "values": {
    "a": "What you need",
    "b": "What we do best",
    "mid": "Us"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-075', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-075.png' });
```
