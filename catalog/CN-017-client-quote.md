# Client quote

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Plain offer](CN-016-plain-offer.md) · [Star review →](CN-018-star-review.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-017.png" alt="Client quote, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-017-9x16.png" alt="Client quote, 9:16" width="100%"></td>
</tr></table>

**CN-017** · Trust · single image · evidence A

What a real client said, with name and role. Use it as proof when you have a quote you are allowed to use.

> **Must be real:** real client, with consent

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Testimonials rank among the top visual formats in Motion’s 2026 Meta benchmark, and LinkedIn buyers trust named peers; TikTok and Pinterest favour native or inspiring posts.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats) · [2](https://runneth.com/library/formats/testimonial)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What they said * | `quote` | 140 | [Your client’s words, exactly as they wrote or said them.] |
| Name * | `name` | 30 | Alex Morgan |
| Who they are * | `role` | 40 | Founder, Your Company |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-017",
  "values": {
    "quote": "[Your client’s words, exactly as they wrote or said them.]",
    "name": "Alex Morgan",
    "role": "Founder, Your Company"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-017', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-017.png' });
```
