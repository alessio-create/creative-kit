# From here to there

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Where we meet](CN-075-where-we-meet.md) · [Where we stand →](CN-077-where-we-stand.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-076.png" alt="From here to there, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-076-9x16.png" alt="From here to there, 9:16" width="100%"></td>
</tr></table>

**CN-076** · Contrast · single image · evidence C

Where you are, two steps, and where you get. Use it to show a path from a problem to a result.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A path to a result suits LinkedIn readers planning change; on Pinterest an abstract path is less useful than a real how-to.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 24 | From here to there |
| Where you are * | `s1` | 44 | Today: all by hand |
| Step * | `s2` | 44 | One place for every enquiry |
| Step | `s3` | 44 | Replies that send themselves |
| Where you get * | `s4` | 44 | You choosing your clients |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-076",
  "values": {
    "title": "From here to there",
    "s1": "Today: all by hand",
    "s2": "One place for every enquiry",
    "s3": "Replies that send themselves",
    "s4": "You choosing your clients"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-076', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-076.png' });
```
