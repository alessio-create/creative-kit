# Score yourself

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Lessons list](CN-158-lessons-list.md) · [Options compared →](CN-160-options-compared.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-159.png" alt="Score yourself, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-159-9x16.png" alt="Score yourself, 9:16" width="100%"></td>
</tr></table>

**CN-159** · Teach · single image · evidence B

Statements to tick and a score key with verdicts. Use it for a self-check readers can do on the image.

> **Must be real:** no medical, legal or financial diagnosis

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

A self-score gives a personal result people save and comment on; a dozen lines are too much for a Story.

Sources: [1](https://runneth.com/library/formats/quiz)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Is your quote process costing you clients? |
| Instruction | `instruction` | 50 | Tick each one that’s true. Count them. |
| Statement 1 * | `q1` | 60 | I reply to enquiries the next day or later. |
| Statement 2 * | `q2` | 60 | My quotes have no end date. |
| Statement 3 * | `q3` | 60 | The price is on the last page. |
| Statement 4 * | `q4` | 60 | Clients must print, sign and scan it. |
| Statement 5 * | `q5` | 60 | I don’t follow up after sending. |
| Statement 6 | `q6` | 60 | I write every quote from scratch. |
| Statement 7 | `q7` | 60 | I can’t say how many quotes I win. |
| Range 1 * | `r1` | 5 | 0-2 |
| Verdict 1 * | `k1` | 40 | You’re fine |
| Range 2 * | `r2` | 5 | 3-4 |
| Verdict 2 * | `k2` | 40 | Fix one thing |
| Range 3 * | `r3` | 5 | 5-7 |
| Verdict 3 * | `k3` | 40 | Time for a new routine |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-159",
  "values": {
    "title": "Is your quote process costing you clients?",
    "instruction": "Tick each one that’s true. Count them.",
    "q1": "I reply to enquiries the next day or later.",
    "q2": "My quotes have no end date.",
    "q3": "The price is on the last page.",
    "q4": "Clients must print, sign and scan it.",
    "q5": "I don’t follow up after sending.",
    "q6": "I write every quote from scratch.",
    "q7": "I can’t say how many quotes I win.",
    "r1": "0-2",
    "k1": "You’re fine",
    "r2": "3-4",
    "k2": "Fix one thing",
    "r3": "5-7",
    "k3": "Time for a new routine"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-159', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-159.png' });
```
