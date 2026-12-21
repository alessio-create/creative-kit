# More, less

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three levels](CN-116-three-levels.md) · [Offer banner on the product →](CN-118-offer-banner-on-the-product.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-117.png" alt="More, less, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-117-9x16.png" alt="More, less, 9:16" width="100%"></td>
</tr></table>

**CN-117** · Contrast · single image · evidence C

Three things to do more and three to do less. Use it for a resolution list or a change of habits.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Habit lists are saved on Instagram and Pinterest and fit LinkedIn’s work advice; eight lines are too many for a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Starting this year |
| More * | `more` | 10 | More |
| More 1 * | `m1` | 26 | Same-day replies |
| More 2 | `m2` | 26 | Written prices |
| More 3 | `m3` | 26 | Returning clients |
| Less * | `less` | 10 | Less |
| Less 1 * | `l1` | 26 | Verbal quotes |
| Less 2 | `l2` | 26 | Scattered files |
| Less 3 | `l3` | 26 | Chasing payments |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-117",
  "values": {
    "title": "Starting this year",
    "more": "More",
    "m1": "Same-day replies",
    "m2": "Written prices",
    "m3": "Returning clients",
    "less": "Less",
    "l1": "Verbal quotes",
    "l2": "Scattered files",
    "l3": "Chasing payments"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-117', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-117.png' });
```
