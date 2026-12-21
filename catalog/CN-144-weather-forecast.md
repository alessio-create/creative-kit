# Weather forecast

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Music player](CN-143-music-player.md) · [Tier list →](CN-145-tier-list.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-144.png" alt="Weather forecast, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-144-9x16.png" alt="Weather forecast, 9:16" width="100%"></td>
</tr></table>

**CN-144** · Attention · single image · evidence C

A forecast screen where the conditions describe a business situation. Use it for a playful outlook on the week, market or season.

> **Must be real:** no real weather data or app design

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A phone forecast is read in a glance, best full screen; on Pinterest a dated forecast has no reason to be saved.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Place line * | `place` | 24 | Your inbox, Monday |
| Condition: sun, cloud, rain or storm * | `condition` | 5 | storm |
| Big word * | `big` | 8 | Stormy |
| Line * | `line` | 50 | Chance of unanswered quotes: high |
| Day 1 (today) | `d1` | 3 | Mon |
| Day 1 word | `w1` | 10 | Stormy |
| Day 2 | `d2` | 3 | Tue |
| Day 2 word | `w2` | 10 | Cloudy |
| Day 3 | `d3` | 3 | Wed |
| Day 3 word | `w3` | 10 | Showers |
| Day 4 | `d4` | 3 | Thu |
| Day 4 word | `w4` | 10 | Sunny |
| Day 5 | `d5` | 3 | Fri |
| Day 5 word | `w5` | 10 | Clear |
| Headline * | `headline` | 60 | Clear skies start with one reply a day. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-144",
  "values": {
    "place": "Your inbox, Monday",
    "condition": "storm",
    "big": "Stormy",
    "line": "Chance of unanswered quotes: high",
    "d1": "Mon",
    "w1": "Stormy",
    "d2": "Tue",
    "w2": "Cloudy",
    "d3": "Wed",
    "w3": "Showers",
    "d4": "Thu",
    "w4": "Sunny",
    "d5": "Fri",
    "w5": "Clear",
    "headline": "Clear skies start with one reply a day."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-144', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-144.png' });
```
