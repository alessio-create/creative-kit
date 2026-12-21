# Says, means

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Iceberg](CN-114-iceberg.md) · [Three levels →](CN-116-three-levels.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-115.png" alt="Says, means, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-115-9x16.png" alt="Says, means, 9:16" width="100%"></td>
</tr></table>

**CN-115** · Contrast · single image · evidence C

Two columns: what clients say and what they mean, three times. Use it for a knowing joke about your field.

> **Must be real:** what clients tend to say, not a quote of one

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Insider humour gets sent on Instagram and TikTok and shared on LinkedIn; six text cells are too much for a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Left column * | `l` | 12 | They say |
| Right column * | `r` | 14 | They mean |
| Says 1 * | `s1` | 28 | “I’ll think about it” |
| Means 1 * | `m1` | 34 | I didn’t get the price |
| Says 2 | `s2` | 28 | “Let’s talk later on” |
| Means 2 | `m2` | 34 | It wasn’t the right time |
| Says 3 | `s3` | 28 | “Send me an email” |
| Means 3 | `m3` | 34 | You didn’t convince me |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-115",
  "values": {
    "l": "They say",
    "r": "They mean",
    "s1": "“I’ll think about it”",
    "m1": "I didn’t get the price",
    "s2": "“Let’s talk later on”",
    "m2": "It wasn’t the right time",
    "s3": "“Send me an email”",
    "m3": "You didn’t convince me"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-115', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-115.png' });
```
