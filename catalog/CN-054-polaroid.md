# Polaroid

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Arrow to the small print](CN-053-arrow-to-the-small-print.md) · [Three voices →](CN-055-three-voices.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-054.png" alt="Polaroid, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-054-9x16.png" alt="Polaroid, 9:16" width="100%"></td>
</tr></table>

**CN-054** · Attention · single image · evidence C

Your own photo in a polaroid frame with a caption. Use it for a behind-the-scenes moment or a memory.

> **Must be real:** your own photo

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

A personal photo fits Instagram and Facebook, where people share moments; on LinkedIn a polaroid feels off key for work.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Caption * | `caption` | 70 | The day we stopped living in spreadsheets. |
| Photo | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-054",
  "values": {
    "caption": "The day we stopped living in spreadsheets."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-054', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-054.png' });
```
