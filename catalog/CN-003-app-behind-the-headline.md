# App behind the headline

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Marked sentence](CN-002-marked-sentence.md) · [Chat exchange →](CN-004-chat-exchange.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-003.png" alt="App behind the headline, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-003-9x16.png" alt="App behind the headline, 9:16" width="100%"></td>
</tr></table>

**CN-003** · Product · single image · evidence B

A headline over a real screenshot of your app or software. Use it to show a digital product is real and what it looks like.

> **Must be real:** real screenshot

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Software buyers on LinkedIn want to see the product; TikTok and Pinterest reward native or inspiring images over product screens.

Sources: [1](https://runneth.com/library/formats/app-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | No more deadlines in your head. |
| Screenshot | `screen` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-003",
  "values": {
    "headline": "No more deadlines in your head."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-003', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-003.png' });
```
