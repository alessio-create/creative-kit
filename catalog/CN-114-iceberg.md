# Iceberg

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Scale](CN-113-scale.md) · [Says, means →](CN-115-says-means.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-114.png" alt="Iceberg, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-114-9x16.png" alt="Iceberg, 9:16" width="100%"></td>
</tr></table>

**CN-114** · Contrast · single image · evidence C

The tip above the water and three things under it. Use it to show the hidden work or causes behind something visible.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

The iceberg is a known internet format people share on Instagram and TikTok and fits LinkedIn’s “hidden work” posts; four layers are small in a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Above the water * | `top` | 34 | What the client sees |
| The tip * | `tip` | 18 | The site |
| Under 1 * | `u1` | 30 | The strategy |
| Under 2 | `u2` | 30 | Rewritten copy |
| Under 3 | `u3` | 30 | Testing on phones |
| Line under * | `line` | 40 | The work is underneath. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-114",
  "values": {
    "top": "What the client sees",
    "tip": "The site",
    "u1": "The strategy",
    "u2": "Rewritten copy",
    "u3": "Testing on phones",
    "line": "The work is underneath."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-114', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-114.png' });
```
