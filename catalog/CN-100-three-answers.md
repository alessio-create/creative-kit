# Three answers

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← In the press](CN-099-in-the-press.md) · [Where the price goes →](CN-101-where-the-price-goes.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-100.png" alt="Three answers, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-100-9x16.png" alt="Three answers, 9:16" width="100%"></td>
</tr></table>

**CN-100** · Trust · single image · evidence B

Three client questions, each with a short answer. Use it as an FAQ in one image.

> **Must be real:** the questions clients really ask

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Q&A suits B2B and high-consideration buyers on LinkedIn; six text blocks fail in Stories and on TikTok’s fast feed.

Sources: [1](https://runneth.com/library/formats/faq) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Before you ask |
| Question 1 * | `q1` | 30 | How long does it take? |
| Answer 1 * | `a1` | 60 | It’s in the quote, with the date. |
| Question 2 | `q2` | 30 | What if I change my mind? |
| Answer 2 | `a2` | 60 | Included changes are agreed in writing before we start. |
| Question 3 | `q3` | 30 | Who looks after me? |
| Answer 3 | `a3` | 60 | One person, from start to finish. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-100",
  "values": {
    "title": "Before you ask",
    "q1": "How long does it take?",
    "a1": "It’s in the quote, with the date.",
    "q2": "What if I change my mind?",
    "a2": "Included changes are agreed in writing before we start.",
    "q3": "Who looks after me?",
    "a3": "One person, from start to finish."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-100', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-100.png' });
```
