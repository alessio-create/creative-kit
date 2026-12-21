# Arrow to the small print

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Calendar invite](CN-052-calendar-invite.md) · [Polaroid →](CN-054-polaroid.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-053.png" alt="Arrow to the small print, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-053-9x16.png" alt="Arrow to the small print, 9:16" width="100%"></td>
</tr></table>

**CN-053** · Attention · single image · evidence C

A headline with an arrow pointing at a small last line. Use it when the twist or the catch sits in the details.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

The arrow forces a second look in the Instagram feed; small print is hard to read in a fast Story and gives Pinterest nothing to save.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `big` | 40 | Read the last line. |
| The last line * | `small` | 90 | It’s the one your clients read first: the price. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-053",
  "values": {
    "big": "Read the last line.",
    "small": "It’s the one your clients read first: the price."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-053', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-053.png' });
```
