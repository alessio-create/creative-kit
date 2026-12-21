# Stop doing this

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Post on the feed](CN-043-post-on-the-feed.md) · [Unpopular opinion →](CN-045-unpopular-opinion.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-044.png" alt="Stop doing this, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-044-9x16.png" alt="Stop doing this, 9:16" width="100%"></td>
</tr></table>

**CN-044** · Attention · single image · evidence A

What to stop doing and what to do instead. Use it for a blunt correction of a habit in your field.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Text-only statics top Meta hit rates, and blunt advice earns comments on LinkedIn and TikTok; it saves less well than a full how-to on Pinterest.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Stop doing * | `stop` | 60 | Stop sending quotes as PDFs. |
| Do this instead * | `instead` | 80 | Send a page they can sign from their phone. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-044",
  "values": {
    "stop": "Stop sending quotes as PDFs.",
    "instead": "Send a page they can sign from their phone."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-044', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-044.png' });
```
