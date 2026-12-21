# Anatomy of an example

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Hub and spokes](CN-155-hub-and-spokes.md) · [Acronym →](CN-157-acronym.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-156.png" alt="Anatomy of an example, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-156-9x16.png" alt="Anatomy of an example, 9:16" width="100%"></td>
</tr></table>

**CN-156** · Teach · single image · evidence B

A piece of copy with numbered marks and a note for each. Use it to teach why an example works.

> **Must be real:** your own text; someone else’s needs permission and credit, never a real company’s ad

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Annotated examples teach by showing, which earns saves on Instagram and readers on LinkedIn; the notes are too small for a Story.

Sources: [1](https://www.tripledart.com/hub/newsletters/marketing-examples) · [2](https://marketingexamples.com/copywriting/tips)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Anatomy of a follow-up that gets a reply |
| Example, with [[n:marked parts]] * | `example` | 240 | Hi Sam, [[1:the quote holds until Friday]]. [[2:Shall I keep the June slot for you?]] [[3:A yes or no is fine.]] |
| Note 1 * | `n1` | 70 | A real deadline, not pressure |
| Note 2 * | `n2` | 70 | One easy question to answer |
| Note 3 | `n3` | 70 | Permission to say no |
| Note 4 | `n4` | 70 | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-156",
  "values": {
    "title": "Anatomy of a follow-up that gets a reply",
    "example": "Hi Sam, [[1:the quote holds until Friday]]. [[2:Shall I keep the June slot for you?]] [[3:A yes or no is fine.]]",
    "n1": "A real deadline, not pressure",
    "n2": "One easy question to answer",
    "n3": "Permission to say no"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-156', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-156.png' });
```
