# Acronym

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Anatomy of an example](CN-156-anatomy-of-an-example.md) · [Lessons list →](CN-158-lessons-list.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-157.png" alt="Acronym, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-157-9x16.png" alt="Acronym, 9:16" width="100%"></td>
</tr></table>

**CN-157** · Teach · single image · evidence C

A word spelled down the side, each letter a step with detail. Use it to make a framework easy to remember.

> **Must be real:** the first letters spell the word

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Acronym frameworks are saved on Instagram and Pinterest and shared on LinkedIn; five rows of detail are too much for a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title | `title` | 40 | A quote that gets signed is CLEAR |
| Letter 1 * | `l1` | 1 | C |
| Word 1 * | `w1` | 18 | Concise |
| Detail 1 | `d1` | 50 | One page, no jargon |
| Letter 2 * | `l2` | 1 | L |
| Word 2 * | `w2` | 18 | Line items |
| Detail 2 | `d2` | 50 | Every price on its own line |
| Letter 3 * | `l3` | 1 | E |
| Word 3 * | `w3` | 18 | End date |
| Detail 3 | `d3` | 50 | The offer holds until a set day |
| Letter 4 | `l4` | 1 | A |
| Word 4 | `w4` | 18 | Ask |
| Detail 4 | `d4` | 50 | One clear next step |
| Letter 5 | `l5` | 1 | R |
| Word 5 | `w5` | 18 | Reply fast |
| Detail 5 | `d5` | 50 | Answer questions the same day |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-157",
  "values": {
    "title": "A quote that gets signed is CLEAR",
    "l1": "C",
    "w1": "Concise",
    "d1": "One page, no jargon",
    "l2": "L",
    "w2": "Line items",
    "d2": "Every price on its own line",
    "l3": "E",
    "w3": "End date",
    "d3": "The offer holds until a set day",
    "l4": "A",
    "w4": "Ask",
    "d4": "One clear next step",
    "l5": "R",
    "w5": "Reply fast",
    "d5": "Answer questions the same day"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-157', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-157.png' });
```
