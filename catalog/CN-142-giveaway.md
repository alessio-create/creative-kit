# Giveaway

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Laurel award](CN-141-laurel-award.md) · [Music player →](CN-143-music-player.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-142.png" alt="Giveaway, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-142-9x16.png" alt="Giveaway, 9:16" width="100%"></td>
</tr></table>

**CN-142** · Offer · single image · evidence B

A prize, three steps to enter and a closing date. Use it for a real contest with published rules.

> **Must be real:** real prize, date and published rules

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Giveaways spike reach on Instagram and in Stories; Facebook demotes “tag a friend” asks, and LinkedIn and Pinterest audiences rarely enter.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics) · [2](https://runneth.com/library/formats/giveaway)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 14 | GIVEAWAY |
| The prize * | `prize` | 50 | A year of free coffee beans |
| Prize picture | `photo` | picture | – |
| Step 1 * | `s1` | 36 | Follow us |
| Step 2 * | `s2` | 36 | Comment with your favourite roast |
| Step 3 * | `s3` | 36 | Tag a friend |
| Closing date * | `ends` | 30 | Closes [date] |
| Rules line * | `rules` | 90 | Full rules at [link]. Not sponsored by the platform. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-142",
  "values": {
    "label": "GIVEAWAY",
    "prize": "A year of free coffee beans",
    "s1": "Follow us",
    "s2": "Comment with your favourite roast",
    "s3": "Tag a friend",
    "ends": "Closes [date]",
    "rules": "Full rules at [link]. Not sponsored by the platform."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-142', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-142.png' });
```
