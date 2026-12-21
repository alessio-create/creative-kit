# Three voices

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Polaroid](CN-054-polaroid.md) · [A case in three lines →](CN-056-a-case-in-three-lines.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-055.png" alt="Three voices, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-055-9x16.png" alt="Three voices, 9:16" width="100%"></td>
</tr></table>

**CN-055** · Trust · single image · evidence A

Three short client quotes, each with who said it. Use it when several real clients say the same thing.

> **Must be real:** real words only, with their OK

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Stacked testimonials are proven Meta proof and suit LinkedIn buyers; three quotes are too dense for Stories and too ad-like for TikTok.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats) · [2](https://runneth.com/library/formats/social-proof-mashup)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Words 1 * | `q1` | 90 | Put a client’s own words here. |
| Who 1 * | `n1` | 40 | Name, company |
| Words 2 | `q2` | 90 | Put another client’s words here. |
| Who 2 | `n2` | 40 | Name, company |
| Words 3 | `q3` | 90 | – |
| Who 3 | `n3` | 40 | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-055",
  "values": {
    "q1": "Put a client’s own words here.",
    "n1": "Name, company",
    "q2": "Put another client’s words here.",
    "n2": "Name, company"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-055', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-055.png' });
```
