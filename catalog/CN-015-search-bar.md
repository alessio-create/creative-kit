# Search bar

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Deadline on the calendar](CN-014-deadline-on-the-calendar.md) · [Plain offer →](CN-016-plain-offer.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-015.png" alt="Search bar, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-015-9x16.png" alt="Search bar, 9:16" width="100%"></td>
</tr></table>

**CN-015** · Attention · single image · evidence B

A search box with what your audience types, and a headline. Use it to show the problem in their own words.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A familiar interface reads at a glance on a full phone screen; on Pinterest, itself a search engine, a fake search bar adds little.

Sources: [1](https://runneth.com/library/formats/native-search) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What they type * | `query` | 40 | web design agency near me |
| Headline * | `headline` | 60 | This is where they look. Do they find you? |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-015",
  "values": {
    "query": "web design agency near me",
    "headline": "This is where they look. Do they find you?"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-015', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-015.png' });
```
