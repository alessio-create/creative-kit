# Hub and spokes

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Decision tree](CN-154-decision-tree.md) · [Anatomy of an example →](CN-156-anatomy-of-an-example.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-155.png" alt="Hub and spokes, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-155-9x16.png" alt="Hub and spokes, 9:16" width="100%"></td>
</tr></table>

**CN-155** · Teach · single image · evidence C

One central idea with up to eight related items around it. Use it to map everything that touches one topic.

> **Must be real:** everything that touches one idea; 4 to 8 spokes

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A topic map suits LinkedIn’s framework posts; eight spokes are unreadable in 9:16 and too static for TikTok.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Everything your price touches |
| Centre * | `hub` | 20 | Your price |
| Spoke 1 * | `s1` | 18 | Who enquires |
| Spoke 2 * | `s2` | 18 | Your margin |
| Spoke 3 * | `s3` | 18 | Scope |
| Spoke 4 * | `s4` | 18 | Speed |
| Spoke 5 | `s5` | 18 | Reviews |
| Spoke 6 | `s6` | 18 | Your hours |
| Spoke 7 | `s7` | 18 | – |
| Spoke 8 | `s8` | 18 | – |
| Line under | `line` | 70 | Change one, and the others move. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-155",
  "values": {
    "title": "Everything your price touches",
    "hub": "Your price",
    "s1": "Who enquires",
    "s2": "Your margin",
    "s3": "Scope",
    "s4": "Speed",
    "s5": "Reviews",
    "s6": "Your hours",
    "line": "Change one, and the others move."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-155', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-155.png' });
```
