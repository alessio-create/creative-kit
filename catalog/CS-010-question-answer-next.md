# Question, answer next

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Step with a picture](CS-009-step-with-a-picture.md) · [Seamless edge →](CS-011-seamless-edge.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-010.png" alt="Question, answer next, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-010-9x16.png" alt="Question, answer next, 9:16" width="100%"></td>
</tr></table>

**CS-010** · Attention · carousel slide · evidence B

An open question, a hint and a swipe line, with the answer on the next slide. Use it to give people a reason to swipe.

> **Must be real:** the next slide really answers it (CS-003 works)

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Held-back answers drive swipes, and Instagram re-serves the next slide to non-swipers; Stories tap forward too, but Pinterest shows one image.

Sources: [1](https://www.socialinsider.io/blog/linkedin-carousel/) · [2](https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-to-improve-reach/730232/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Question * | `question` | 90 | Why do clients go quiet after the quote? |
| Hint | `hint` | 60 | Hint: it’s rarely the price. |
| Swipe line | `next` | 30 | Answer on the next slide |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-010",
  "values": {
    "question": "Why do clients go quiet after the quote?",
    "hint": "Hint: it’s rarely the price.",
    "next": "Answer on the next slide"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-010', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-010.png' });
```
