# Incoming call

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Search suggestions](CN-132-search-suggestions.md) · [Bar chart →](CN-134-bar-chart.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-133.png" alt="Incoming call, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-133-9x16.png" alt="Incoming call, 9:16" width="100%"></td>
</tr></table>

**CN-133** · Attention · single image · evidence B

A full-screen incoming call from your brand, with buttons. Use it for services where a call is the next step.

> **Must be real:** the caller is you, neutral design

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A call screen is native to the full-screen phone view of Stories; LinkedIn and Pinterest viewers are not in a phone moment.

Sources: [1](https://runneth.com/library/formats/phone-call-mockup) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Who is calling * | `caller` | 24 | Your accountant |
| Status line | `status` | 30 | calling about your tax return |
| Headline * | `headline` | 60 | Better we call now than the tax office later. |
| Left button | `decline` | 14 | Later |
| Right button | `accept` | 14 | Answer |
| Picture | `avatar` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-133",
  "values": {
    "caller": "Your accountant",
    "status": "calling about your tax return",
    "headline": "Better we call now than the tax office later.",
    "decline": "Later",
    "accept": "Answer"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-133', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-133.png' });
```
