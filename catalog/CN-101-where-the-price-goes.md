# Where the price goes

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three answers](CN-100-three-answers.md) · [Reply time →](CN-102-reply-time.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-101.png" alt="Where the price goes, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-101-9x16.png" alt="Where the price goes, 9:16" width="100%"></td>
</tr></table>

**CN-101** · Trust · single image · evidence C

Four items that make up your price. Use it to justify a quote and build trust in your pricing.

> **Must be real:** the real items of your quote

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Price transparency matters to B2B buyers on LinkedIn; a cost breakdown is dense for Stories and dull on TikTok and Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 28 | Where your money goes |
| Item 1 * | `i1` | 34 | Research and strategy |
| Item 2 * | `i2` | 34 | Design and copy |
| Item 3 | `i3` | 34 | Build and launch |
| Item 4 | `i4` | 34 | Support after delivery |
| Line | `line` | 50 | Every item is listed in the quote. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-101",
  "values": {
    "title": "Where your money goes",
    "i1": "Research and strategy",
    "i2": "Design and copy",
    "i3": "Build and launch",
    "i4": "Support after delivery",
    "line": "Every item is listed in the quote."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-101', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-101.png' });
```
