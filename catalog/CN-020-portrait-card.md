# Portrait card

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three facts](CN-019-three-facts.md) · [Question asked often →](CN-021-question-asked-often.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-020.png" alt="Portrait card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-020-9x16.png" alt="Portrait card, 9:16" width="100%"></td>
</tr></table>

**CN-020** · Trust · single image · evidence C

A real photo of a person with name, role and a line. Use it to introduce yourself, a team member or a speaker.

> **Must be real:** real photo

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Faces and names build trust where people follow people, on Instagram and LinkedIn; Pinterest has little use for a personal introduction.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Photo | `photo` | picture | – |
| Name * | `name` | 30 | Laura B. |
| Role * | `role` | 40 | Freelance brand designer |
| Line * | `line` | 70 | I run your project myself, from first sketch to delivery. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-020",
  "values": {
    "name": "Laura B.",
    "role": "Freelance brand designer",
    "line": "I run your project myself, from first sketch to delivery."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-020', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-020.png' });
```
