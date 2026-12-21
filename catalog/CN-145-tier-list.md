# Tier list

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Weather forecast](CN-144-weather-forecast.md) · [Bingo card →](CN-146-bingo-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-145.png" alt="Tier list, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-145-9x16.png" alt="Tier list, 9:16" width="100%"></td>
</tr></table>

**CN-145** · Teach · single image · evidence C

Items ranked in four tiers. Use it for an opinionated ranking that invites disagreement.

> **Must be real:** your own opinion, careful with named rivals

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Tier lists invite argument in the comments on Instagram and TikTok; four rows of small items are unreadable in a Story.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Ways to send a quote, ranked |
| Tier 1 label | `t1` | 3 | S |
| Tier 2 label | `t2` | 3 | A |
| Tier 3 label | `t3` | 3 | B |
| Tier 4 label | `t4` | 3 | C |
| Tier 1 items, split by ; * | `r1` | 80 | Signable link; Shared page |
| Tier 2 items, split by ; * | `r2` | 80 | PDF by email |
| Tier 3 items, split by ; | `r3` | 80 | Spreadsheet |
| Tier 4 items, split by ; | `r4` | 80 | Voice message |
| Line | `cta` | 40 | Agree? Tell us in the comments. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-145",
  "values": {
    "title": "Ways to send a quote, ranked",
    "t1": "S",
    "t2": "A",
    "t3": "B",
    "t4": "C",
    "r1": "Signable link; Shared page",
    "r2": "PDF by email",
    "r3": "Spreadsheet",
    "r4": "Voice message",
    "cta": "Agree? Tell us in the comments."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-145', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-145.png' });
```
