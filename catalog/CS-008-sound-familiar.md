# Sound familiar?

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Chapter divider](CS-007-chapter-divider.md) · [Step with a picture →](CS-009-step-with-a-picture.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-008.png" alt="Sound familiar?, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-008-9x16.png" alt="Sound familiar?, 9:16" width="100%"></td>
</tr></table>

**CS-008** · Attention · carousel slide · evidence B

A headline and three typical thoughts of your reader, then the turn. Use it to name the problem before you explain it.

> **Must be real:** thoughts typical of your audience, not quotes from real clients

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Problem-first slides let readers recognise themselves, which suits Instagram, LinkedIn and TikTok; Pinterest searchers want the answer, not the problem.

Sources: [1](https://www.socialinsider.io/blog/linkedin-carousel/) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 30 | Sound familiar? |
| Thought 1 * | `t1` | 70 | I’ll send the quote tonight. |
| Thought 2 * | `t2` | 70 | Why haven’t they replied? |
| Thought 3 | `t3` | 70 | Maybe the price was too high. |
| Turn line | `turn` | 50 | Here’s what’s really going on |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-008",
  "values": {
    "headline": "Sound familiar?",
    "t1": "I’ll send the quote tonight.",
    "t2": "Why haven’t they replied?",
    "t3": "Maybe the price was too high.",
    "turn": "Here’s what’s really going on"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-008', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-008.png' });
```
