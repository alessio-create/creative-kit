# Lessons list

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Acronym](CN-157-acronym.md) · [Score yourself →](CN-159-score-yourself.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-158.png" alt="Lessons list, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-158-9x16.png" alt="Lessons list, 9:16" width="100%"></td>
</tr></table>

**CN-158** · Teach · single image · evidence B

An experience line, a title and up to seven lessons. Use it for thought leadership: what years of work taught you.

> **Must be real:** the years and counts in the kicker are real

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Lessons from experience are a LinkedIn and Instagram staple; seven lines are too many for a Story.

Sources: [1](https://runneth.com/library/formats/listicle)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Experience line | `kicker` | 32 | [n] years, [n] clients |
| Title * | `title` | 40 | Seven things I’d tell my first-year self |
| Lesson 1 * | `l1` | 70 | Put the price in writing, always. |
| Lesson 2 * | `l2` | 70 | Send the quote the same day you talk. |
| Lesson 3 * | `l3` | 70 | One clear deadline beats three soft ones. |
| Lesson 4 * | `l4` | 70 | Say no to work you can’t do well. |
| Lesson 5 * | `l5` | 70 | Raise prices for new clients first. |
| Lesson 6 | `l6` | 70 | Follow up once. Then let it go. |
| Lesson 7 | `l7` | 70 | Write down what every job taught you. |
| Name | `byline` | 30 | Alex Morgan |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-158",
  "values": {
    "kicker": "[n] years, [n] clients",
    "title": "Seven things I’d tell my first-year self",
    "l1": "Put the price in writing, always.",
    "l2": "Send the quote the same day you talk.",
    "l3": "One clear deadline beats three soft ones.",
    "l4": "Say no to work you can’t do well.",
    "l5": "Raise prices for new clients first.",
    "l6": "Follow up once. Then let it go.",
    "l7": "Write down what every job taught you.",
    "byline": "Alex Morgan"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-158', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-158.png' });
```
