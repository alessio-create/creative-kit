# Front page

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Voice message](CN-104-voice-message.md) · [Spreadsheet →](CN-106-spreadsheet.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-105.png" alt="Front page, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-105-9x16.png" alt="Front page, 9:16" width="100%"></td>
</tr></table>

**CN-105** · Attention · single image · evidence B

A newspaper front page with your headline. Use it to make an announcement feel like news.

> **Must be real:** your headline, not a real newspaper

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

The press look makes news feel bigger on Facebook and LinkedIn; on Pinterest an announcement has no lasting value.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats) · [2](https://runneth.com/library/formats/editorial)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Masthead * | `masthead` | 28 | Special edition |
| Headline * | `headline` | 90 | Freelancer replies to client in ten minutes. Client signs. |
| Under the headline | `sub` | 70 | The news that shouldn’t be news. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-105",
  "values": {
    "masthead": "Special edition",
    "headline": "Freelancer replies to client in ten minutes. Client signs.",
    "sub": "The news that shouldn’t be news."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-105', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-105.png' });
```
