# Myth and fact

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Dictionary entry](CN-012-dictionary-entry.md) · [Deadline on the calendar →](CN-014-deadline-on-the-calendar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-013.png" alt="Myth and fact, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-013-9x16.png" alt="Myth and fact, 9:16" width="100%"></td>
</tr></table>

**CN-013** · Contrast · single image · evidence C

A myth and the fact that corrects it, with a source. Use it to clear up a common misconception in your field.

> **Must be real:** source required

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Correcting a belief with a source earns saves on Instagram and credibility on LinkedIn; five text blocks with a source are too much for a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Myth label * | `mythLabel` | 10 | MYTH |
| Myth * | `myth` | 50 | “Nobody is really using AI yet.” |
| Fact label * | `factLabel` | 10 | FACT |
| Fact * | `fact` | 60 | Business use of AI grew XX% in a single year. |
| Source * | `source` | 80 | Source: publisher, year |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-013",
  "values": {
    "mythLabel": "MYTH",
    "myth": "“Nobody is really using AI yet.”",
    "factLabel": "FACT",
    "fact": "Business use of AI grew XX% in a single year.",
    "source": "Source: publisher, year"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-013', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-013.png' });
```
