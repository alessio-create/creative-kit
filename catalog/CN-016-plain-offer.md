# Plain offer

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Search bar](CN-015-search-bar.md) · [Client quote →](CN-017-client-quote.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-016.png" alt="Plain offer, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-016-9x16.png" alt="Plain offer, 9:16" width="100%"></td>
</tr></table>

**CN-016** · Product · single image · evidence B

A small line, a headline offer and a button. Use it for a simple direct-response ad when the offer itself is the message.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Direct-response statics are the core of Meta ads, and a button pairs with the Stories link sticker; on TikTok and Pinterest a bare banner reads as an interruption.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Small line on top * | `eyebrow` | 30 | WEBSITES FOR B2B COMPANIES |
| Headline * | `headline` | 50 | A website that brings enquiries, not just visits. |
| Button * | `button` | 24 | Book a call |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-016",
  "values": {
    "eyebrow": "WEBSITES FOR B2B COMPANIES",
    "headline": "A website that brings enquiries, not just visits.",
    "button": "Book a call"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-016', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-016.png' });
```
