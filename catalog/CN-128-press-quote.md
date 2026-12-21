# Press quote

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Objection comment, answered](CN-127-objection-comment-answered.md) · [Low-star review, answered →](CN-129-low-star-review-answered.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-128.png" alt="Press quote, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-128-9x16.png" alt="Press quote, 9:16" width="100%"></td>
</tr></table>

**CN-128** · Trust · single image · evidence B

An outlet’s exact words, the article title and the date. Use it when real coverage says something good about you.

> **Must be real:** real coverage, exact words, logo only with permission

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Coverage from a trusted outlet reassures Facebook and LinkedIn audiences; TikTok and Pinterest users do not respond to press logos.

Sources: [1](https://runneth.com/library/formats/press) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats) · [3](https://www.foreplay.co/adlibrary/formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Outlet name * | `outlet` | 30 | Name of the outlet |
| Their exact words * | `quote` | 140 | [The sentence from the article, word for word.] |
| Article title * | `article` | 70 | Title of the article |
| Date * | `date` | 20 | [date] |
| Where to read it | `link` | 40 | Link in our bio |
| Outlet logo | `logo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-128",
  "values": {
    "outlet": "Name of the outlet",
    "quote": "[The sentence from the article, word for word.]",
    "article": "Title of the article",
    "date": "[date]",
    "link": "Link in our bio"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-128', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-128.png' });
```
