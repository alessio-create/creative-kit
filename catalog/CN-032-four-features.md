# Four features

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Price card](CN-031-price-card.md) · [Browser window →](CN-033-browser-window.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-032.png" alt="Four features, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-032-9x16.png" alt="Four features, 9:16" width="100%"></td>
</tr></table>

**CN-032** · Product · single image · evidence B

A headline and four features. Use it to sum up what your product does in one image.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Feature callouts are a core static format in Meta ads and suit buyers comparing tools on LinkedIn; four items are too dense for a Story.

Sources: [1](https://runneth.com/library/formats/feature-benefit-pointout) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | What’s on your board |
| Feature * | `one` | 26 | Project status |
| Feature * | `two` | 26 | Approved files |
| Feature * | `three` | 26 | Next deliveries |
| Feature * | `four` | 26 | Invoices |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-032",
  "values": {
    "headline": "What’s on your board",
    "one": "Project status",
    "two": "Approved files",
    "three": "Next deliveries",
    "four": "Invoices"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-032', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-032.png' });
```
