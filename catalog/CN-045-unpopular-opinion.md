# Unpopular opinion

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Stop doing this](CN-044-stop-doing-this.md) · [The one thing →](CN-046-the-one-thing.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-045.png" alt="Unpopular opinion, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-045-9x16.png" alt="Unpopular opinion, 9:16" width="100%"></td>
</tr></table>

**CN-045** · Attention · single image · evidence A

A label and one contrarian opinion. Use it to take a stand and start a discussion.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Opinions drive comments on LinkedIn, Instagram and TikTok; Pinterest is a search tool for ideas, not debate.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 26 | Unpopular opinion |
| Opinion * | `opinion` | 110 | The prettiest website doesn’t sell. The one that answers does. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-045",
  "values": {
    "label": "Unpopular opinion",
    "opinion": "The prettiest website doesn’t sell. The one that answers does."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-045', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-045.png' });
```
