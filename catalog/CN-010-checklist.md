# Checklist

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Question on colour](CN-009-question-on-colour.md) · [Three steps →](CN-011-three-steps.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-010.png" alt="Checklist, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-010-9x16.png" alt="Checklist, 9:16" width="100%"></td>
</tr></table>

**CN-010** · Trust · single image · evidence B

A title and three ticked items. Use it for a short to-do list people can check themselves against.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●● strong |

Checklists are reference content people save, the strongest signal on Pinterest and a top one on Instagram; on TikTok a plain list looks like a slide, not a post.

Sources: [1](https://runneth.com/library/formats/listicle) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | What to bring to the first call |
| First item * | `one` | 36 | Your website and social channels |
| Second item * | `two` | 36 | Your latest sales numbers |
| Third item * | `three` | 36 | Who your best clients are |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-010",
  "values": {
    "title": "What to bring to the first call",
    "one": "Your website and social channels",
    "two": "Your latest sales numbers",
    "three": "Who your best clients are"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-010', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-010.png' });
```
