# Receipt

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← The one thing](CN-046-the-one-thing.md) · [Whiteboard →](CN-048-whiteboard.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-047.png" alt="Receipt, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-047-9x16.png" alt="Receipt, 9:16" width="100%"></td>
</tr></table>

**CN-047** · Attention · single image · evidence C

A receipt listing what a problem costs, with a total. Use it to show the hidden price of not acting, in words.

> **Must be real:** what a problem costs, in words

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

A playful receipt is a sendable joke on Instagram and TikTok; Pinterest users search for ideas, not someone else’s costs.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Receipt for a Monday |
| Item 1 * | `i1` | 34 | Quote redone from scratch |
| Item 2 | `i2` | 34 | Client calling back |
| Item 3 | `i3` | 34 | File nobody can find |
| Item 4 | `i4` | 34 | Invoice fixed by hand |
| Total * | `total` | 34 | Total: half a day |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-047",
  "values": {
    "title": "Receipt for a Monday",
    "i1": "Quote redone from scratch",
    "i2": "Client calling back",
    "i3": "File nobody can find",
    "i4": "Invoice fixed by hand",
    "total": "Total: half a day"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-047', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-047.png' });
```
