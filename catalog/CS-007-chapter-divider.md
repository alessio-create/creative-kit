# Chapter divider

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Contents](CS-006-contents.md) · [Sound familiar? →](CS-008-sound-familiar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-007.png" alt="Chapter divider, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-007-9x16.png" alt="Chapter divider, 9:16" width="100%"></td>
</tr></table>

**CS-007** · Teach · carousel slide · evidence B

A full-colour divider with the part number, title and a line. Use it to split a long carousel into parts.

> **Must be real:** the only full-accent slide, so it reads as a pause

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Dividers give long LinkedIn documents a sense of progress; out of a long carousel the slide has no job.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| This part’s number * | `part` | 2 | 2 |
| Number of parts * | `parts` | 1 | 3 |
| Label | `label` | 12 | Part |
| Part title * | `title` | 50 | Writing the quote |
| Line under | `sub` | 60 | Slides 5 to 8 |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-007",
  "values": {
    "part": "2",
    "parts": "3",
    "label": "Part",
    "title": "Writing the quote",
    "sub": "Slides 5 to 8"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-007', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-007.png' });
```
