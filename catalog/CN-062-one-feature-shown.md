# One feature, shown

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Certificate](CN-061-certificate.md) · [Two plans →](CN-063-two-plans.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-062.png" alt="One feature, shown, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-062-9x16.png" alt="One feature, shown, 9:16" width="100%"></td>
</tr></table>

**CN-062** · Product · single image · evidence B

A tag, one feature, one line and a screenshot. Use it to spotlight a single feature of your software.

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

One feature with proof suits software buyers on LinkedIn; TikTok and Pinterest reward native or inspiring posts over product screens.

Sources: [1](https://runneth.com/library/formats/feature-benefit-pointout) · [2](https://runneth.com/library/formats/ui-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Tag * | `tag` | 20 | New |
| Feature * | `name` | 34 | Sign from your phone |
| One line * | `line` | 90 | The client opens it, reads it and signs. Nothing to print. |
| Screenshot | `screen` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-062",
  "values": {
    "tag": "New",
    "name": "Sign from your phone",
    "line": "The client opens it, reads it and signs. Nothing to print."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-062', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-062.png' });
```
