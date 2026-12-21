# Music player

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Giveaway](CN-142-giveaway.md) · [Weather forecast →](CN-144-weather-forecast.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-143.png" alt="Music player, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-143-9x16.png" alt="Music player, 9:16" width="100%"></td>
</tr></table>

**CN-143** · Attention · single image · evidence C

A music player with your headline as the track title. Use it for a playful message about mood, routine or a “playlist”.

> **Must be real:** no real songs, artists or app design

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A player screen is familiar and playful on a phone, in feed and Stories; LinkedIn and Pinterest audiences are not in that mood.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Track title (headline) * | `title` | 40 | Songs to send invoices to |
| Artist line * | `artist` | 30 | Your brand |
| Cover picture | `art` | picture | – |
| Progress (0-100) | `progress` | 3 | 35 |
| Time played | `tStart` | 5 | 1:12 |
| Track length | `tEnd` | 5 | 3:40 |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-143",
  "values": {
    "title": "Songs to send invoices to",
    "artist": "Your brand",
    "progress": "35",
    "tStart": "1:12",
    "tEnd": "3:40"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-143', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-143.png' });
```
