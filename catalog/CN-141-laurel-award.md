# Laurel award

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Article excerpt](CN-140-article-excerpt.md) · [Giveaway →](CN-142-giveaway.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-141.png" alt="Laurel award, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-141-9x16.png" alt="Laurel award, 9:16" width="100%"></td>
</tr></table>

**CN-141** · Trust · single image · evidence B

A laurel badge with the award name, year and who gave it. Use it when you won a real award your audience recognises.

> **Must be real:** a real award; their logo only with permission

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Third-party awards reassure Facebook buyers and LinkedIn’s professionals; TikTok and Pinterest users are not moved by badges.

Sources: [1](https://runneth.com/library/formats/certification-badge) · [2](https://www.foreplay.co/adlibrary/formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline | `headline` | 40 | Thank you to everyone who voted |
| Award name * | `award` | 30 | Best new local business |
| Year * | `year` | 4 | 20XX |
| Given by * | `by` | 40 | Name of the awarding body |
| Line | `line` | 70 | We’ll keep earning it. |
| Awarding body’s logo | `logo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-141",
  "values": {
    "headline": "Thank you to everyone who voted",
    "award": "Best new local business",
    "year": "20XX",
    "by": "Name of the awarding body",
    "line": "We’ll keep earning it."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-141', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-141.png' });
```
