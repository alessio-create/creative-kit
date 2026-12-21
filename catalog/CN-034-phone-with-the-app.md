# Phone with the app

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Browser window](CN-033-browser-window.md) · [Inbox →](CN-035-inbox.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-034.png" alt="Phone with the app, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-034-9x16.png" alt="Phone with the app, 9:16" width="100%"></td>
</tr></table>

**CN-034** · Product · single image · evidence B

A phone showing your app screen, with a headline and a line. Use it to promote a mobile app or a phone-first service.

> **Must be real:** real screenshot

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A phone inside a phone feels native in Instagram and Stories; Pinterest is for ideas and products, not app screens.

Sources: [1](https://runneth.com/library/formats/app-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 50 | Your project, in your pocket. |
| Line * | `sub` | 80 | Status, files and deadlines, up to date. |
| Screenshot | `screen` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-034",
  "values": {
    "headline": "Your project, in your pocket.",
    "sub": "Status, files and deadlines, up to date."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-034', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-034.png' });
```
