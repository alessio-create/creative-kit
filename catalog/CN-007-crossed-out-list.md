# Crossed-out list

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Before / after split](CN-006-before-after-split.md) · [Stamp on the document →](CN-008-stamp-on-the-document.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-007.png" alt="Crossed-out list, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-007-9x16.png" alt="Crossed-out list, 9:16" width="100%"></td>
</tr></table>

**CN-007** · Contrast · single image · evidence C

Three crossed-out items and the one that stays. Use it to say what you dropped, or what your offer leaves out.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

A strike-through list stops the scroll and gets sent on Instagram and TikTok; it has no reference value to save on Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Crossed out * | `one` | 24 | The spreadsheet |
| Crossed out * | `two` | 24 | The address book |
| Crossed out * | `three` | 24 | The folders |
| What stays * | `final` | 30 | One place. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-007",
  "values": {
    "one": "The spreadsheet",
    "two": "The address book",
    "three": "The folders",
    "final": "One place."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-007', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-007.png' });
```
