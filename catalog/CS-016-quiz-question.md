# Quiz question

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Save and send](CS-015-save-and-send.md) · [Quiz answer →](CS-017-quiz-answer.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-016.png" alt="Quiz question, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-016-9x16.png" alt="Quiz question, 9:16" width="100%"></td>
</tr></table>

**CS-016** · Attention · carousel slide · evidence B

A quiz question with up to four options and a swipe line. Use it in a carousel where the next slide gives the answer.

> **Must be real:** one right answer, given on the next slide (CS-017); the number is `point`

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

A question to answer makes people swipe on Instagram and TikTok; Pinterest shows one image, so the answer is lost.

Sources: [1](https://runneth.com/library/formats/quiz) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label | `label` | 16 | Quiz |
| Question * | `question` | 90 | What should go on the first line of a quote? |
| Option A * | `a` | 40 | Your logo |
| Option B * | `b` | 40 | The price |
| Option C | `c` | 40 | A thank-you |
| Option D | `d` | 40 | The terms |
| Swipe line | `next` | 30 | Answer on the next slide |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-016",
  "values": {
    "label": "Quiz",
    "question": "What should go on the first line of a quote?",
    "a": "Your logo",
    "b": "The price",
    "c": "A thank-you",
    "d": "The terms",
    "next": "Answer on the next slide"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-016', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-016.png' });
```
